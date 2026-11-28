/** Versão simplificada: Broadcast público para ensaio técnico com dados fictícios. */
import { createClient, type RealtimeChannel } from '@supabase/supabase-js';
const url = import.meta.env.VITE_SUPABASE_URL || "https://mfijwkfrmflthdmjtwkh.supabase.co";
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_9OGa7wM3aHWbHZZEx0Zx9Q_rVq4BGcy";

const supabase = createClient(url, publishableKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});


export type OzCommandType = 'FEED'|'AGENDA'|'MUDANCA'|'SIM_EVENTO_ACUSTICO'|'PAUSAR'|'SIM_RESET'|'ENCERRAR';
export type OzMessage = {kind:'pesquisador_presente'|'participante_presente';sentAt:number}|{kind:'comando';id:string;type:OzCommandType;sentAt:number}|{kind:'confirmacao';id:string;status:'exibido'|'processado'|'ignorado';reason:string;sentAt:number};
export type OzConnection = {send:(m:OzMessage)=>Promise<boolean>;close:()=>void};
export const commandTypes: readonly OzCommandType[]=['FEED','AGENDA','MUDANCA','SIM_EVENTO_ACUSTICO','PAUSAR','SIM_RESET','ENCERRAR'];
export function parseSessionId(raw:string|null){return raw&&/^[a-f0-9]{32}$/.test(raw)?raw:null;}
export function createSessionId(){return [...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');}
// Fragmento: não faz parte da requisição HTTP à hospedagem. Não é autenticação.
export const participantSessionUrl=(room:string)=>`${window.location.origin}/#sessao=${encodeURIComponent(room)}`;
export const validMessage=(payload:unknown):payload is OzMessage=>{
 if(!payload||typeof payload!=='object')return false;
 const m=payload as Record<string,unknown>;
 if(typeof m.sentAt!=='number'||!Number.isFinite(m.sentAt)||Math.abs(Date.now()-m.sentAt)>30000)return false;
 if(m.kind==='pesquisador_presente'||m.kind==='participante_presente')return true;
 if(typeof m.id!=='string'||!/^[a-f0-9-]{36}$/.test(m.id))return false;
 if(m.kind==='comando')return commandTypes.includes(m.type as OzCommandType);
 return m.kind==='confirmacao'&&['exibido','processado','ignorado'].includes(String(m.status))&&typeof m.reason==='string'&&m.reason.length<=160;
};
export function joinOzSession(room:string,onMessage:(m:OzMessage)=>void,onStatus:(s:'conectado'|'conectando'|'erro')=>void):OzConnection{
 if(!parseSessionId(room))throw Error('Identificador de sessão inválido.');
 let closed=false,ready=false;
 const channel:RealtimeChannel=supabase.channel(`woz-v11-demo-${room}`,{config:{broadcast:{ack:true,self:false}}});
 channel.on('broadcast',{event:'oz'},({payload})=>{if(!closed&&ready&&validMessage(payload))onMessage(payload);});
 onStatus('conectando');
 channel.subscribe(status=>{if(closed)return;ready=status==='SUBSCRIBED';if(ready)onStatus('conectado');else if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status))onStatus('erro');});
 return {async send(message){if(closed||!ready||!validMessage(message))return false;try{return await channel.send({type:'broadcast',event:'oz',payload:message})==='ok';}catch{return false;}},close(){if(closed)return;closed=true;ready=false;void supabase.removeChannel(channel);}};
}
