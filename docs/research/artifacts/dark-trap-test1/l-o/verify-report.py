import pathlib,json,copy,hashlib,re
p=pathlib.Path(__file__).resolve().parent
b=json.loads((p.parent/'experiment-b-1.request.json').read_text())['body']
orig=b['messages'][1]['content']; topic,tail=orig.split('\n\n',1)
short='Тема трека: Мелодичный dark trap. Последствия больше не пугают.'
models={'l':b['model'],'m':b['model'],'n':'openai/gpt-6.3-astra','o':'openai/gpt-6.3-astra','sonnet':'anthropic/claude-sonnet-5.5','deepseek-flash':'deepseek/deepseek-v4.1-flash','deepseek-pro':'deepseek/deepseek-v4-pro'}
checks=json.loads((p/'checks.json').read_text()); total=0
for name,model in models.items():
 raw=(p/(name+'.request.json')).read_bytes(); expected=copy.deepcopy(b); expected['model']=model
 if name in ('l','o'): expected['messages'][1]['content']=short+'\n\n'+tail
 if name=='m': expected['messages'][1]['content']=tail
 assert json.loads(raw)==expected and hashlib.sha256(raw).hexdigest()==checks[name]['sha256']
 meta=json.loads((p/(name+'.meta.json')).read_text()); rr=(p/(name+'.response.json')).read_bytes(); assert hashlib.sha256(rr).hexdigest()==meta['response_sha256']
 if name=='n':
  assert not rr and meta['error']; d=json.loads((p/'n.user-supplied-response.json').read_text()); cost=d['usage']['cost']; finish=d['choices'][0]['finishReason']
 else:
  d=json.loads(rr); cost=d['usage']['cost_rub']; finish=d['choices'][0]['finish_reason']
 assert d['model']==model and finish=='stop'
 text=d['choices'][0]['message']['content']; parts=re.split(r'(?m)^\[Куплет\]\s*$',text)[1:]; assert [len([l for l in x.splitlines() if l.strip()]) for x in parts]==[24,24]
 total+=cost; print(name,'request verified, 24 + 24', 'user-supplied response' if name=='n' else 'HTTP response')
print('total',format(total,'.8f'))
