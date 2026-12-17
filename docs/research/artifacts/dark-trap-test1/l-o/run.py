import json,urllib.request,urllib.error,time,datetime,hashlib,copy,pathlib
root=pathlib.Path(__file__).resolve().parents[5]
out=root/'docs/research/artifacts/dark-trap-test1/l-o'; out.mkdir(parents=True,exist_ok=True)
env={}
for line in (root/'server/.env').read_text().splitlines():
 if '=' in line and not line.lstrip().startswith('#'):
  k,v=line.split('=',1); env[k]=v.strip().strip('"\'')
b=json.loads((root/'docs/research/artifacts/dark-trap-test1/experiment-b-1.request.json').read_text())['body']
user=b['messages'][1]['content']; first,rest=user.split('\n\n',1)
assert first.startswith('Тема трека: ')
short='Тема трека: Мелодичный dark trap. Последствия больше не пугают.'
specs=[('l',b['model'],short+'\n\n'+rest),('m',b['model'],rest),('n','openai/gpt-6.3-astra',user),('o','openai/gpt-6.3-astra',short+'\n\n'+rest),('sonnet','anthropic/claude-sonnet-5.5',user),('deepseek-flash','deepseek/deepseek-v4.1-flash',user),('deepseek-pro','deepseek/deepseek-v4-pro',user)]
checks={}
for name,model,content in specs:
 body=copy.deepcopy(b); body['model']=model; body['messages'][1]['content']=content
 restored=copy.deepcopy(body); restored['model']=b['model']; restored['messages'][1]['content']=user
 assert restored==b
 if name in ('l','o'): assert content.replace(short,first,1)==user
 if name=='m': assert first+'\n\n'+content==user
 if name in ('n','sonnet','deepseek-flash','deepseek-pro'): assert content==user
 raw=json.dumps(body,ensure_ascii=False,separators=(',',':')).encode(); (out/(name+'.request.json')).write_bytes(raw)
 checks[name]={'model':model,'only_expected_changes':restored==b,'sha256':hashlib.sha256(raw).hexdigest(),'topic_check':True}
(out/'checks.json').write_text(json.dumps(checks,ensure_ascii=False,indent=2))
for name,model,content in specs:
 path=out/(name+'.response.json'); meta=out/(name+'.meta.json')
 if path.exists() or meta.exists(): print('SKIP existing',name,flush=True); continue
 raw=(out/(name+'.request.json')).read_bytes()
 req=urllib.request.Request(env['AI_BASE_URL']+'/chat/completions',data=raw,headers={'Authorization':'Bearer '+env['AI_API_KEY'],'Content-Type':'application/json'},method='POST')
 started=datetime.datetime.now(datetime.timezone.utc).isoformat(); t=time.monotonic(); print('START',name,started,flush=True)
 status=None; error=None; response=b''
 try:
  with urllib.request.urlopen(req,timeout=600) as r: status=r.status; response=r.read()
 except urllib.error.HTTPError as e: status=e.code; response=e.read(); error='HTTPError'
 except Exception as e: error=type(e).__name__+': '+str(e)
 elapsed=round(time.monotonic()-t,3)
 path.write_bytes(response)
 metadata={'started_utc':started,'elapsed_seconds':elapsed,'http_status':status,'error':error,'request_sha256':hashlib.sha256(raw).hexdigest(),'response_sha256':hashlib.sha256(response).hexdigest()}
 meta.write_text(json.dumps(metadata,ensure_ascii=False,indent=2))
 try:
  obj=json.loads(response); print('DONE',name,status,elapsed,'usage',json.dumps(obj.get('usage'),ensure_ascii=False),'finish',[x.get('finish_reason') for x in obj.get('choices',[])], 'error',obj.get('error'),flush=True)
 except Exception: print('DONE',name,status,elapsed,error,flush=True)
