import { useEffect, useRef, useState } from 'react';
import './woz-scenarios.css';

export type WozScenario = 'feed' | 'agenda';
const posts = [
  { id: 'parque', name: 'Marina', initials: 'M', color: '#dbe9df', icon: '🌿', title: 'Um passeio no parque', body: 'Hoje encontrei um caminho novo entre as árvores.' },
  { id: 'livro', name: 'Lucas', initials: 'L', color: '#eee4d5', icon: '📚', title: 'Leitura da semana', body: 'Separei um livro para ler aos poucos.' },
  { id: 'plantas', name: 'Bianca', initials: 'B', color: '#e6e4f4', icon: '🪴', title: 'Meu pequeno jardim', body: 'As plantas da janela estão crescendo.' },
  { id: 'desenho', name: 'Alex', initials: 'A', color: '#e3ebf2', icon: '✏️', title: 'Tempo para desenhar', body: 'Experimentei algumas cores no caderno.' },
  { id: 'receita', name: 'Júlia', initials: 'J', color: '#f1e7de', icon: '🍎', title: 'Uma ideia de lanche', body: 'Frutas e um copo de água para a tarde.' },
  { id: 'ceu', name: 'Rafa', initials: 'R', color: '#e1e9f2', icon: '☁️', title: 'O céu de hoje', body: 'Observei as nuvens por alguns minutos.' },
];
const tasks = [
  { id: 'material', title: 'Separar material', detail: 'Deixar caderno e lápis por perto.' },
  { id: 'revisar', title: 'Revisar conteúdo', detail: 'Escolher um assunto para revisar.' },
  { id: 'exercicios', title: 'Fazer exercícios', detail: 'Resolver algumas atividades no próprio ritmo.' },
  { id: 'anotacoes', title: 'Organizar anotações', detail: 'Guardar as ideias principais no caderno.' },
];
function toggle(items: string[], id: string) {
  return items.includes(id) ? items.filter(x => x !== id) : [...items, id];
}

/** The host keeps this component mounted during T19 and the original support flow. */
export function WozScenarioSurface({scenario, changeNotice, hidden, paused, ended, blocked, onManualSupport, onPause, onResume, onEnd}: {
  scenario: WozScenario; changeNotice: boolean; hidden: boolean; paused: boolean; ended: boolean; blocked: boolean;
  onManualSupport: () => void; onPause: () => void; onResume: () => void; onEnd: () => void;
}) {
  const [tab, setTab] = useState<'feed'|'saved'>('feed');
  const [likes, setLikes] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [place, setPlace] = useState('Sala de estudos');
  const [noticeRead, setNoticeRead] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  useEffect(() => { if (changeNotice) setNoticeRead(false); }, [changeNotice]);
  // Restore the prior scroll position after returning from CalmTEA; all choices stay in memory.
  useEffect(() => { if (!hidden && !paused && scroller.current) scroller.current.scrollTop = position.current; }, [hidden, paused]);
  const shown = tab === 'saved' ? posts.filter(p => saved.includes(p.id)) : posts;
  const post = posts.find(p => p.id === selectedPost);
  return <section className="woz-surface" hidden={hidden} aria-label="Aplicativo fictício de avaliação" inert={blocked || hidden ? true : undefined}>
    <header className="woz-head"><span className="woz-kicker">Ambiente fictício de teste</span><h1>{scenario === 'feed' ? 'Conecta' : 'Minha rotina'}</h1><p>{scenario === 'feed' ? 'Publicações de hoje' : 'Atividades de estudo'}</p></header>
    {ended ? <div className="woz-state"><h2>Sessão encerrada</h2><p>Você não precisa fazer mais nenhuma atividade.</p></div> : paused ? <div className="woz-state"><h2>Atividade pausada</h2><p>Avise o pesquisador quando quiser continuar ou encerrar.</p><button onClick={onResume}>Retomar</button><button onClick={onEnd}>Encerrar</button></div> : <>
      <div ref={scroller} className="woz-scroll" onScroll={e => { if (!hidden && !paused) position.current = e.currentTarget.scrollTop; }}>
        {scenario === 'feed' ? <>
          <nav aria-label="Navegação do feed" className="woz-tabs"><button aria-pressed={tab === 'feed'} onClick={() => {setTab('feed');setSelectedPost(null);}}>Início</button><button aria-pressed={tab === 'saved'} onClick={() => {setTab('saved');setSelectedPost(null);}}>Salvos ({saved.length})</button></nav>
          {post ? <article className="woz-post"><button onClick={() => setSelectedPost(null)}>← Voltar</button><h2>{post.title}</h2><div className="woz-image" style={{background:post.color}} aria-hidden="true">{post.icon}</div><p>{post.body}</p></article> : <>{!shown.length && <p>Nenhuma publicação salva ainda.</p>}{shown.map(p => <article className="woz-post" key={p.id}>
            <div className="woz-author"><span className="woz-avatar" aria-hidden="true">{p.initials}</span><span>{p.name} · perfil fictício</span></div>
            <button className="woz-post-open" onClick={() => setSelectedPost(p.id)}><span className="woz-image" style={{background:p.color}} aria-hidden="true">{p.icon}</span><span className="woz-title">{p.title}</span></button>
            <p>{p.body}</p><div className="woz-actions"><button aria-pressed={likes.includes(p.id)} onClick={() => setLikes(a=>toggle(a,p.id))}>{likes.includes(p.id)?'♥ Curtido':'♡ Curtir'}</button><button aria-pressed={saved.includes(p.id)} onClick={()=>setSaved(a=>toggle(a,p.id))}>{saved.includes(p.id)?'✓ Salvo':'☆ Salvar'}</button></div>
          </article>)}</>}
        </> : <>
          {changeNotice && <aside className="woz-notice" role="status"><h2>Mudança de local</h2><p>A sala de estudos está ocupada. Nesta situação fictícia, há pessoas conversando na sala de estar.</p>{!noticeRead && <button onClick={()=>setNoticeRead(true)}>Entendi</button>}</aside>}
          <article className="woz-post"><p className="woz-kicker">14:00 – 15:00</p><h2>Estudar</h2><label htmlFor="woz-local">Local de estudo</label><select id="woz-local" value={place} onChange={e=>setPlace(e.target.value)}><option disabled={changeNotice}>Sala de estudos</option><option>Sala de estar</option><option>Outro local</option></select>{changeNotice && place==='Sala de estudos' && <p>Escolha outro local, se desejar.</p>}</article>
          <h2>Minhas tarefas</h2><p>{completed.length} de {tasks.length} concluídas</p>
          {tasks.map(t=><article className="woz-task" key={t.id}><label><input type="checkbox" checked={completed.includes(t.id)} onChange={()=>setCompleted(a=>toggle(a,t.id))}/>{t.title}</label><button aria-expanded={expanded===t.id} onClick={()=>setExpanded(v=>v===t.id?null:t.id)}>Detalhes</button>{expanded===t.id && <p>{t.detail}</p>}</article>)}
        </>}
      </div>
      <footer className="woz-footer"><button onClick={onManualSupport}>Apoio manual</button><button onClick={onPause}>Pausar</button><button onClick={onEnd}>Encerrar</button></footer>
    </>}
  </section>;
}
