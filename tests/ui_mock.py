"""Optional UI smoke test: pip install playwright; python -m playwright install chromium; python tests/ui_mock.py.
Mocks RPC/auth, not a test of the SQL backend. Does not change any deployed data.
"""
import json, pathlib, shutil
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]/'site'
bank=json.loads((root/'questions.json').read_text()); ids=[q['id'] for chapter in range(1,6) for q in [x for x in bank if x['chapter']==chapter][:6]]
# Browser-side mock. The actual RPC is not involved.
mock=r'''window.supabase={createClient(){let phase='idle',answers={},submitted=false,started=Date.now()-5000;
let u={id:'player-a'}, profile={name:'Tester',elo:1000,wins:0,losses:0,draws:0,streak:0};
return {auth:{getSession:async()=>({data:{session:{user:u}}}),onAuthStateChange(){},signOut:async()=>({})},rpc:async (name,{p_action:a,p_data:d}={})=>{
if(name==='quiz_leaderboard')return {data:[{...profile,position:1,is_me:true}]};if(a==='join')phase='queue';if(a==='state'&&phase==='queue')phase='active';if(a==='answer')answers[d.id]=d.choice;
if(a==='submit')submitted=true;if(a==='state'&&submitted)phase='finished';if(a==='dismiss'){phase='idle';submitted=false;answers={};}
let r={phase,profile,server_now:new Date().toISOString()};if(a==='dashboard')Object.assign(r,{ranks:[profile],history:[],chapter_stats:[]});
if(['active','finished'].includes(phase)){Object.assign(r,{match:'match-1',ids:IDS,starts_at:new Date(started).toISOString(),deadline:new Date(started+1200000).toISOString(),mine:{name:'Tester',elo:1000,answers,submitted},opponent:{name:'Opponent',elo:1000,count:5,submitted:phase==='finished',online:true}});}
if(phase==='finished')Object.assign(r,{outcome:'win',reason:'submitted',score:1,elapsed_ms:10000,delta:16,opponent_score:0,opponent_elapsed_ms:12000,opponent_delta:-16,answer_key:Object.fromEntries(IDS.map(x=>[x,['A']])),opponent_answers:{}});
return {data:r};}}}};'''.replace('IDS',json.dumps(ids))
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which("chromium") or None,headless=True,args=['--no-sandbox']); page=browser.new_page(viewport={'width':1280,'height':900}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    html=(root/'index.html').read_text().split('<script src="config.js">')[0]+'</body></html>'
    page.set_content(html)
    page.add_style_tag(path=str(root/'style.css'));page.add_style_tag(path=str(root/'arena.css'));page.add_style_tag(path=str(root/'redesign.css'));page.add_script_tag(path=str(root/'theme.js'))
    page.evaluate("data=>{window.QUIZ_CONFIG={url:'https://test.supabase.co',key:'test'};window.fetch=async()=>({ok:true,json:async()=>data});}",bank)
    page.add_script_tag(content=mock);page.add_script_tag(path=str(root/'rank.js'));page.add_script_tag(path=str(root/'dashboard.js'));page.add_script_tag(path=str(root/'arena.js')); page.get_by_text('Tìm trận xếp hạng').wait_for(); page.locator('[data-theme-toggle]').click();assert page.locator('html').get_attribute('data-theme')=='dark';page.locator('#navRanks').click();page.get_by_text('Vị trí của bạn:').wait_for();page.locator('#rankSearch').fill('notfound');assert 'Không có người chơi' in page.locator('#rankResults').inner_text();page.locator('#rankSearch').fill('');page.locator('#navProfile').click();page.locator('#join').click();page.get_by_text('Đang tìm đối thủ...').wait_for();page.locator('#arena-question').wait_for(timeout=10000);assert 'CÂU 1/30' in page.locator('#arena-question').inner_text();assert '0/30 câu đã trả lời' in page.locator('#online').inner_text()
    assert page.locator('[data-choice]').count()>=4;assert len(ids)==30
    assert 'Đáp án:' not in page.locator('#online').inner_text()
    page.locator('[data-choice="A"]').click();page.locator('[data-choice="A"].selected').wait_for();page.locator('#submitArena').click();page.locator('#yesModal').click();page.get_by_text('Bạn đã nộp bài. Đang chờ đối thủ.').wait_for();page.get_by_text('CHIẾN THẮNG!').wait_for(timeout=10000)
    assert 'Đáp án:' in page.locator('#online').inner_text();assert '+16 Elo' in page.locator('#online').inner_text();assert '/30' in page.locator('#online').inner_text();page.locator('#lobby').click();page.locator('#join').wait_for()
    page.close();page=browser.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.set_content((root/'practice.html').read_text());page.add_style_tag(path=str(root/'redesign.css'));page.add_script_tag(path=str(root/'theme.js'));page.locator('#practice').click();page.locator('[data-answer]').first.click();assert page.locator('.feedback').count()==1
    assert not errors,errors
    browser.close()
print('PASS: dashboard → queue → battle → answer → submit → spectator → result → lobby; original practice feedback; no JS errors.')
