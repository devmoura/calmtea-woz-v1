import {useEffect,useRef,useState} from 'react';
import {createSessionId,joinOzSession,participantSessionUrl,type OzConnection,type OzCommandType} from './ozRemote';

export function WozOperator(){
 const [room,R]=useState(''),[status,S]=useState('inativo'),[last,B]=useState(0),[now,N]=useState(Date.now()),[busy,Q]=useState(false),[logs,G]=useState<string[]>([]),[scenario,C]=useState(''),[changed,H]=useState(false),[paused,U]=useState(false),[ended,F]=useState(false),[sent,T]=useState(false);
 const connection=useRef<OzConnection|null>(null);
 const pending=useRef(new Map<string,{type:OzCommandType,timer:number}>());
 const log=(s:string)=>G(a=>[s,...a].slice(0,16));
 useEffect(()=>{const t=window.setInterval(()=>N(Date.now()),1000);return()=>window.clearInterval(t)},[]);
 useEffect(()=>{if(!room)return;let c:OzConnection;
   c=joinOzSession(room,m=>{
     if(m.kind==='participante_presente'){B(Date.now());return;}
     if(m.kind!=='confirmacao')return;
     const p=pending.current.get(m.id);if(!p)return;
     window.clearTimeout(p.timer);pending.current.delete(m.id);Q(false);
     // A mensagem textual recebida não é renderizada: somente estados técnicos conhecidos.
     log(`${p.type}: ${m.status}`);
     if(m.status==='ignorado')return;
     switch(p.type){
       case 'FEED':C('feed');H(false);T(false);U(false);break;
       case 'AGENDA':C('agenda');H(false);T(false);U(false);break;
       case 'MUDANCA':H(true);break;
       case 'SIM_EVENTO_ACUSTICO':T(true);break;
       case 'PAUSAR':U(true);break;
       case 'ENCERRAR':F(true);break;
       case 'SIM_RESET':C('');H(false);T(false);U(false);break;
     }
   },s=>S(s));
   connection.current=c;
   const t=window.setInterval(()=>void c.send({kind:'pesquisador_presente',sentAt:Date.now()}),4000);
   return()=>{window.clearInterval(t);for(const p of pending.current.values())window.clearTimeout(p.timer);pending.current.clear();c.close();connection.current=null;};
 },[room]);
 const online=status==='conectado'&&last>0&&now-last<20000;
 const create=()=>{B(0);C('');H(false);T(false);U(false);F(false);Q(false);S('conectando');G(['Sessão demonstrativa criada.']);R(createSessionId());};
 const close=()=>{connection.current?.close();R('');B(0);S('inativo');Q(false);log('Canal fechado neste navegador. Feche também a sessão no celular.');};
 const send=async(type:OzCommandType)=>{
   if(!online||busy||ended||!connection.current)return;
   Q(true);const id=crypto.randomUUID();
   const timer=window.setTimeout(()=>{pending.current.delete(id);Q(false);log(`${type}: sem confirmação; verifique o celular.`)},9000);
   pending.current.set(id,{type,timer});
   if(!(await connection.current.send({kind:'comando',type,id,sentAt:Date.now()}))){window.clearTimeout(timer);pending.current.delete(id);Q(false);log('Falha de envio.');}
 };
 const disabled=!online||busy||ended;
 const actions:[OzCommandType,string][]=[['FEED','Iniciar cenário 1 — feed'],['AGENDA','Iniciar cenário 2 — agenda'],['MUDANCA','Mudança de local'],['SIM_EVENTO_ACUSTICO','Acionar convite T19'],['PAUSAR','Pausar'],['SIM_RESET','Reiniciar preparação'],['ENCERRAR','Encerrar no celular']];
 return <div className="operator-app"><main className="operator-panel">
  <p className="eyebrow">CALMTEA-WOZ-V1.1 · MÁGICO DE OZ</p><h1>OP01 — Teste remoto</h1>
  <p>Ensaio técnico com dados fictícios. Canal público, sem login e sem autenticação. Não inserir dados pessoais nem utilizar para coleta formal sem revisão de segurança e ética.</p>
  {!room?<button className="woz-op-button" onClick={create}>Criar sessão</button>:<>
   <p>Servidor: {status} · Participante: {online?'conectado':'aguardando'}</p>
   <label>Link individual (não compartilhar com terceiros)<input readOnly className="oz-link-input" value={participantSessionUrl(room)} onFocus={e=>e.target.select()}/></label>
   <button className="woz-op-button" onClick={()=>void navigator.clipboard.writeText(participantSessionUrl(room)).then(()=>log('Link copiado.')).catch(()=>log('Copie manualmente.'))}>Copiar link</button>
   <p>Cenário: {scenario||'preparação'} · {ended?'encerrado':paused?'Pausa — retomada voluntária no celular':'em andamento'}</p>
   {paused&&!ended&&<button className="woz-op-button" onClick={()=>U(false)}>Confirmar que a pessoa retomou voluntariamente</button>}
   <div className="woz-actions">{actions.map(([type,label])=><button key={type} className="woz-op-button" disabled={disabled||(paused&&type!=='ENCERRAR')||(type==='MUDANCA'&&(scenario!=='agenda'||changed))||(type==='SIM_EVENTO_ACUSTICO'&&(!scenario||sent||(scenario==='agenda'&&!changed)))||(type==='PAUSAR'&&(!scenario||paused))} onClick={()=>void send(type)}>{label}</button>)}</div>
   <button className="woz-op-button" disabled={busy} onClick={close}>Fechar canal local</button>
  </>}
  <h2>Registro técnico temporário</h2><ul>{logs.map((l,i)=><li key={i}>{l}</li>)}</ul>
 </main></div>;
}
