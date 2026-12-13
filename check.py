from pathlib import Path
from threading import Thread
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
import os
os.chdir(Path(__file__).resolve().parents[1])
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); c=b.new_context(); page=c.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(f'http://127.0.0.1:{server.server_port}/'); page.wait_for_selector('#app h1'); print(page.evaluate('''()=>{const all=bank.flat(); const bad=all.filter(q=>!topics[q.topic]|| (q.type==='mc'&&(q.options.length!==4||new Set(q.options).size!==4||!Number.isInteger(q.correct)||q.correct<0||q.correct>3))||(q.type==='short'&&!Number.isFinite(q.answer))||(q.type==='tf'&&(q.items.length!==4||q.items.some(i=>typeof i[1]!=='boolean')))); return {questions:all.length,unique:byQuestion.size,exams:exams.length,bad:bad.length,badExams:exams.filter(e=>e.length!==22||e.slice(0,12).some(q=>q.type!=='mc')||e.slice(12,16).some(q=>q.type!=='tf')||e.slice(16).some(q=>q.type!=='short')).length,scoring:exams.every(e=>e.reduce((s,q)=>s+points(q,scoreQuestion(q,q.type==='mc'?String(q.correct):q.type==='short'?String(q.answer):Object.fromEntries(q.items.map((i,j)=>[j,String(i[1])])))),0)===10)}}'''))
 for width in [390,768,1280]:
  page.set_viewport_size({'width':width,'height':844}); print('viewport',width,page.evaluate('''()=>{let out=[];for(const v of [...document.querySelectorAll('nav [data-view]')].map(x=>x.dataset.view)){go(v);out.push([v,document.documentElement.scrollWidth<=innerWidth]);}go('home');return out}'''))
 page.evaluate('navigator.serviceWorker.ready');page.wait_for_function('navigator.serviceWorker.controller !== null');c.set_offline(True);page.reload();page.wait_for_selector('#app h1');print('offline',page.title(),'errors',errors);assert not errors
 b.close()
