import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-600.css'
import './style.css'
import Camera from './Camera'
import Optica from './Optica'
import Sensor from './Sensor'
import Ruido from './Ruido'
import {slides,chapters,sources} from './slides'

type Glyph='iris'|'index'|'screen'|'notes'|'left'|'right'|'reset'|'close'|'play'|'focus'|'timer'
function Icon({type,size=20}:{type:Glyph,size?:number}){
 const paths:Record<Glyph,React.ReactNode>={
 iris:<><circle cx="12" cy="12" r="9.5"/>{Array.from({length:6},(_,i)=><path key={i} d="M12 2.5 17 11" transform={`rotate(${i*60} 12 12)`}/>)}</>,
 index:<><path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/></>,
 screen:<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>,
 notes:<><rect x="3" y="4" width="18" height="15" rx="1"/><path d="M8 4v15m3-10h6m-6 4h4"/></>,
 left:<path d="m14 6-6 6 6 6"/>,right:<path d="m10 6 6 6-6 6"/>,reset:<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>,
 close:<path d="m5 5 14 14m0-14L5 19"/>,play:<path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>,
 focus:<><rect x="3" y="4" width="18" height="13" rx="1"/><path d="M12 17v4m-5 0h10"/></>,
 timer:<><circle cx="12" cy="13" r="8"/><path d="M9 2h6m-3 3v2m0 2v5l3 2"/></>}
 return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>
}
function Intro(){return <div className="process">{['Escena','Luz','Objetivo','Sensor','Señal eléctrica','Imagen digital'].map((s,i)=><div key={s}><svg viewBox="0 0 90 60" fill="none" stroke="currentColor" strokeWidth="1.5">{[
<path d="M5 51 30 18l11 15 11-22 33 40z M24 26l7 3 4-4"/>,<path d="M1 30q11-34 22 0t22 0t22 0t22 0"/>,<><ellipse cx="46" cy="30" rx="9" ry="25"/><path d="M2 16h37l48 16M2 44h37l48-16"/></>,<>{Array.from({length:24},(_,j)=><rect key={j} x={18+j%6*9} y={12+Math.floor(j/6)*9} width="6" height="6"/>)}</>,<path d="M1 32h12l4-16 7 28 6-35 7 39 5-15h10l4-10 4 14 5-12 5 7h15"/>,<><rect x="12" y="8" width="65" height="43"/><path d="m14 46 21-23 13 14 9-11 18 21"/><circle cx="62" cy="18" r="4"/></>][i]}</svg><span>{s}</span></div>)}</div>}
function Conclusions(){return <div className="conclusions">{[['λ','Propagación','La onda determina el patrón de difracción.'],['hν','Detección','La energía de un fotón puede generar carga.'],['√N','Estadística','Más electrones reducen el ruido relativo.']].map(([a,b,c])=><div key={a}><i>{a}</i><strong>{b}</strong><p>{c}</p></div>)}</div>}
const pad=(n:number)=>String(n).padStart(2,'0')
function slideFromHash(){const n=slides.findIndex(s=>s.id===location.hash.slice(1));return Math.max(0,n)}
const isControl=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('input,select,textarea,[contenteditable=true]')
function App(){
 const [n,setN]=useState(slideFromHash),[epoch,setEpoch]=useState(0),[clean,setClean]=useState(false),[full,setFull]=useState(false),[msg,setMsg]=useState('')
 const modal=useRef<HTMLDialogElement>(null),presenter=useRef<Window|null>(null),start=useRef<[number,number]|null>(null)
 const s=slides[n],ch=Number(s.id.split('.')[0]),group=slides.filter(i=>i.id.split('.')[0]===String(ch)),sub=group.indexOf(s)+1
 function go(i:number){const v=Math.min(slides.length-1,Math.max(0,i));setN(v);history.replaceState(null,'','#'+slides[v].id);modal.current?.close();setMsg('')}
 function syncNotes(w:Window){if(w.closed)return; const d=w.document;const label=d.querySelector('#slide'),notes=d.querySelector('#notes'),next=d.querySelector('#next');if(label&&notes&&next){label.textContent=pad(n+1)+' / '+slides.length+'   ·   '+s.title;notes.textContent=s.notes;next.textContent=slides[n+1]?'A continuación · '+slides[n+1].title:'Fin de la presentación';(d.querySelector('#back') as HTMLButtonElement).disabled=n===0;(d.querySelector('#forward') as HTMLButtonElement).disabled=n===slides.length-1}}
 function openNotes(){const w=window.open('','fotografia-notas','popup,width=600,height=440');if(!w){setMsg('Permite ventanas emergentes para abrir las notas privadas.');return}presenter.current=w;w.document.open();w.document.write('<!doctype html><html lang="es"><meta charset="utf-8"><title>Notas privadas · Lucas Pérez</title><style>body{background:#171a19;color:#eee;font:18px/1.6 system-ui;padding:20px}small{color:#eaa26e}h1{font-size:23px}button{padding:9px 16px;margin-right:8px}#next{color:#afbab3}</style><small>NOTAS DEL PRESENTADOR</small><h1 id="slide"></h1><p id="notes"></p><p id="next"></p><button id="back">Anterior</button><button id="forward">Siguiente</button></html>');w.document.close();w.document.querySelector('#back')!.addEventListener('click',()=>setN(i=>Math.max(0,i-1)));w.document.querySelector('#forward')!.addEventListener('click',()=>setN(i=>Math.min(slides.length-1,i+1)));syncNotes(w);w.focus()}
 async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{setMsg('El navegador ha bloqueado la pantalla completa. Puedes usar F11.')}}
 useEffect(()=>{if(presenter.current)syncNotes(presenter.current);history.replaceState(null,'','#'+s.id)},[n])
 useEffect(()=>{const onFull=()=>setFull(!!document.fullscreenElement);const hash=()=>setN(slideFromHash());document.addEventListener('fullscreenchange',onFull);window.addEventListener('hashchange',hash);return()=>{document.removeEventListener('fullscreenchange',onFull);window.removeEventListener('hashchange',hash)}},[])
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(isControl(e.target)||e.altKey||e.ctrlKey||e.metaKey||modal.current?.open)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(n+(e.key==='ArrowRight'?1:-1))}else if(e.key.toLowerCase()==='p'||e.key==='Escape')setClean(v=>e.key==='Escape'?false:!v);else if(e.key.toLowerCase()==='f')void fullscreen();else if(e.key.toLowerCase()==='i')modal.current?.showModal()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[n])
 return <div className={'app '+(clean?'clean':'')} onTouchStart={e=>{start.current=(e.target as Element).closest('button,a,input,select,textarea,canvas,.simulation,dialog')?null:[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];start.current=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)go(n+(dx<0?1:-1))}}>
 <header><div className="brand"><Icon type="iris" size={30}/><span>Cuaderno de óptica</span></div><div className="headerTools"><button onClick={()=>modal.current?.showModal()}><Icon type="index"/>Índice</button><span className="divider"/><button title="Notas privadas" aria-label="Notas privadas" onClick={openNotes}><Icon type="notes"/></button><button title="Modo presentación (P)" aria-label="Modo presentación" onClick={()=>setClean(true)}><Icon type="focus"/></button><button title="Pantalla completa (F)" aria-label={full?'Salir de pantalla completa':'Pantalla completa'} onClick={fullscreen}><Icon type="screen"/></button></div></header>
 {clean&&<button className="exitClean" onClick={()=>setClean(false)} title="Salir del modo presentación (P)">Salir del modo presentación</button>}
 <main key={s.id} className={n===0?'cover':'lesson'}>
 {n===0?<><div className="coverCopy"><div className="eyebrow"><em/> Trabajo de investigación</div><h1>La física detrás<br/>de la <i>fotografía</i></h1><p className="subtitle">De la luz a la imagen digital</p><p className="question">¿Cómo puede una cámara transformar fotones en una fotografía?</p><button className="primary" onClick={()=>go(1)}><Icon type="play" size={15}/>Iniciar presentación</button><div className="author">Lucas Pérez <span/> Física · 2.º de Bachillerato</div></div><figure className="heroFigure"><div className="figTop"><span>FIG. 01</span> SISTEMA ÓPTICO</div><Camera/><figcaption><span className="legendLine"/> Esquema óptico <b> / </b> Vista explosionada</figcaption></figure></>:
 <><div className="lessonNarrative"><div className="lessonHead"><div className="eyebrow"><em/>{ch===8?'Referencias':pad(ch)+' / '+chapters[ch]}</div><h2>{s.title}</h2><p>{s.body}</p></div>
 {s.formula&&<div className="formula" dangerouslySetInnerHTML={{__html:katex.renderToString(s.formula,{throwOnError:true,output:'htmlAndMathml'})}}/>}
 </div><div className="simulation" key={s.id+'-'+epoch}>{ch===1?<Intro/>:ch===2||ch===3?<Optica id={s.id}/>:ch===4||ch===5?<Sensor id={s.id}/>:ch===6||s.id==='7.1'?<Ruido id={s.id}/>:ch===7?<Conclusions/>:<div className="sources">{sources.map(([a,b,url])=><a key={a} href={url} target="_blank" rel="noreferrer"><strong>{a}</strong><span>{b}</span></a>)}</div>}</div>
 <div className="lessonMeta"><span>{group.length>1?`Apartado ${sub} de ${group.length}`:chapters[ch]}</span>{ch>=2&&ch<=7&&s.id!=='7.2'&&<><span>{s.id==='7.1'?'Comparación experimental':'Modelo teórico'}</span><button onClick={()=>setEpoch(v=>v+1)}><Icon type="reset" size={14}/>Reiniciar</button></>}</div></>}
 </main>
 <footer><div className="rail" role="progressbar" aria-label="Progreso general" aria-valuenow={n+1} aria-valuemax={slides.length} aria-valuemin={1}>{slides.map((slide,i)=><span className={i<=n?'done':''} key={slide.id}/>)}</div><div className="footrow"><div className="location"><strong>{pad(n+1)}</strong><small> / {pad(slides.length)}</small><span className="divider"/>{n===0?'Portada':ch===8?'Bibliografía':s.id+' · '+chapters[ch]}</div><div className="arrows"><span>Diapositiva</span><button aria-label="Anterior" onClick={()=>go(n-1)} disabled={n===0}><Icon type="left" size={18}/></button><button aria-label="Siguiente" onClick={()=>go(n+1)} disabled={n===slides.length-1}><Icon type="right" size={18}/></button></div></div></footer>
 {msg&&<button className="message" onClick={()=>setMsg('')}>{msg}</button>}
 <dialog ref={modal} onClick={e=>{if(e.target===modal.current)modal.current.close()}}><div className="indexHead"><h2>Índice</h2><button aria-label="Cerrar índice" onClick={()=>modal.current?.close()}><Icon type="close"/></button></div><nav>{chapters.map((c,i)=><section key={c}><strong>{pad(i)} · {c}</strong>{slides.map((a,j)=>Number(a.id.split('.')[0])===i&&<button key={a.id} aria-current={j===n?'step':undefined} onClick={()=>go(j)}>{a.title}</button>)}</section>)}</nav></dialog>
 </div>
}
createRoot(document.getElementById('root')!).render(<App/>)

