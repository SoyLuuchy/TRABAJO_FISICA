import '@fontsource/bodoni-moda/latin-400.css'
import {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import presenterFont from '@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2?url'
import './style.css'
import {Anatomy} from './Anatomy'
import Camera from './Camera'
import Optica from './Optica'
import Sensor from './Sensor'
import Ruido from './Ruido'
import LightPath from './LightPath'
import {ExperimentPhotos} from './UserPhotos'
import {slides,chapters,sources} from './slides'
import './refinement.css'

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
function Conclusions(){return <div className="conclusions">{[
 ['λ','Nitidez','Al cerrar de f/4 a f/11, el diámetro del disco de Airy se multiplica por 2,75.'],
 ['hν','Detección','Un fotón de 550 nm aporta 2,25 eV. Puede liberar un electrón en el silicio.'],
 ['√N','Ruido','Con cuatro veces más electrones, el ruido fotónico relativo se reduce a la mitad.']
].map(([a,b,c])=><div key={a}><i>{a}</i><strong>{b}</strong><p>{c}</p></div>)}</div>}
const pad=(n:number)=>String(n).padStart(2,'0')
function slideFromHash(){const n=slides.findIndex(s=>s.id===(location.hash.slice(1)==='1.2'?'1.3':location.hash.slice(1)));return Math.max(0,n)}
const isControl=(target:EventTarget|null)=>target instanceof Element&&!!target.closest('input,select,textarea,[contenteditable=true]')
function App(){
 const [n,setN]=useState(slideFromHash),[epoch,setEpoch]=useState(0),[clean,setClean]=useState(false),[full,setFull]=useState(false),[msg,setMsg]=useState('')
 const presenter=useRef<Window|null>(null),start=useRef<[number,number]|null>(null)
 const [color,setColor]=useState(false)
 const s=slides[n],ch=Number(s.id.split('.')[0])
 function go(i:number){const v=Math.min(slides.length-1,Math.max(0,i));setN(v);history.replaceState(null,'','#'+slides[v].id);setMsg('')}
 function syncNotes(w:Window){if(w.closed)return; const d=w.document;const label=d.querySelector('#slide'),notes=d.querySelector('#notes'),next=d.querySelector('#next');if(label&&notes&&next){label.textContent=pad(n+1)+' / '+slides.length+'   ·   '+s.title;notes.textContent=s.notes;next.textContent=slides[n+1]?'A continuación · '+slides[n+1].title:'Fin de la presentación';(d.querySelector('#back') as HTMLButtonElement).disabled=n===0;(d.querySelector('#forward') as HTMLButtonElement).disabled=n===slides.length-1}}
 function openNotes(){const w=window.open('','fotografia-notas','popup,width=600,height=440');if(!w){setMsg('Permite ventanas emergentes para abrir las notas privadas.');return}presenter.current=w;w.document.open();w.document.write('<!doctype html><html lang="es"><meta charset="utf-8"><title>Notas privadas · Lucas Pérez</title><style>@font-face{font-family:Montserrat;src:url('+presenterFont+') format("woff2");font-weight:100 900}body{background:white;color:#171717;font:18px/1.6 Montserrat,Arial,sans-serif;padding:20px}small{color:#555}h1{font-size:23px}button{font:inherit;background:white;border:1px solid #aaa;padding:6px 12px;margin-right:8px}#next{color:#555}</style><small>NOTAS DEL PRESENTADOR</small><h1 id="slide"></h1><p id="notes"></p><p id="next"></p><button id="back">Anterior</button><button id="forward">Siguiente</button></html>');w.document.close();w.document.querySelector('#back')!.addEventListener('click',()=>setN(i=>Math.max(0,i-1)));w.document.querySelector('#forward')!.addEventListener('click',()=>setN(i=>Math.min(slides.length-1,i+1)));syncNotes(w);w.focus()}
 async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{setMsg('El navegador ha bloqueado la pantalla completa. Puedes usar F11.')}}
 useEffect(()=>{window.scrollTo(0,0)},[n,clean])
 useEffect(()=>{if(presenter.current)syncNotes(presenter.current);history.replaceState(null,'','#'+s.id)},[n])
 useEffect(()=>{const onFull=()=>setFull(!!document.fullscreenElement);const hash=()=>setN(slideFromHash());document.addEventListener('fullscreenchange',onFull);window.addEventListener('hashchange',hash);return()=>{document.removeEventListener('fullscreenchange',onFull);window.removeEventListener('hashchange',hash)}},[])
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(isControl(e.target)||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(n+(e.key==='ArrowRight'?1:-1))}else if(e.key.toLowerCase()==='p'||e.key==='Escape')setClean(v=>e.key==='Escape'?false:!v);else if(e.key.toLowerCase()==='f')void fullscreen()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[n])
 return <div className={'app '+(clean?'clean':'')} onTouchStart={e=>{start.current=(e.target as Element).closest('button,a,input,select,textarea,canvas,.simulation,dialog')?null:[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!start.current)return;const dx=e.changedTouches[0].clientX-start.current[0],dy=e.changedTouches[0].clientY-start.current[1];start.current=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.6)go(n+(dx<0?1:-1))}}>
 <header><div className="headerTools"><button title="Notas privadas" aria-label="Notas privadas" onClick={openNotes}><Icon type="notes"/></button><button title="Modo presentación (P)" aria-label="Modo presentación" onClick={()=>setClean(true)}><Icon type="focus"/></button><button title="Pantalla completa (F)" aria-label={full?'Salir de pantalla completa':'Pantalla completa'} onClick={fullscreen}><Icon type="screen"/></button></div></header>
 {clean&&<div className="shutterEntry" aria-hidden="true"/>}
 {clean&&<button className="exitClean" onClick={()=>setClean(false)} title="Salir del modo presentación (P)">Salir del modo presentación</button>}
 <main key={s.id} className={n===0?'cover':'lesson'}>
 {n===0?<><div className="coverCopy"><h1><small>La física detrás de la</small>Fotografía</h1><p className="subtitle">De la luz a la imagen digital</p><button className="primary" onClick={()=>{go(1);setClean(true)}}><Icon type="play" size={15}/>Iniciar presentación</button><div className="author">Lucas Pérez · 2.º de Bachillerato</div></div><figure className="heroFigure"><Camera/></figure></>:
 <><div className="sheetHead"><h2>{ch===8?'Bibliografía':<><span className="chapterNumber">{ch}.</span><span>{chapters[ch]}</span></>}</h2>{ch!==8&&<div className="sheetSubject">{s.id==='1.1'?'1.1 y 1.2':s.id} {s.title}</div>}</div><div className="lessonNarrative"><div className="lessonHead"></div>
 {s.formula&&<div className="formula" dangerouslySetInnerHTML={{__html:katex.renderToString(s.formula,{throwOnError:true,output:'htmlAndMathml'})}}/>}
 </div><div className={'simulation '+(color?'inColor':'')} key={s.id+'-'+epoch}>{s.id==='1.1'?<div className="origin"><div className="greekWord">φῶς <i>+</i> γραφή</div><em>Escribir con luz</em><div>Película fotosensible → Sensor digital</div></div>:s.id==='1.3'?<Anatomy/>:s.id==='1.4'?<LightPath/>:s.id==='7.1'?<ExperimentPhotos/>:s.id==='2.5'?<Optica id="2.3"/>:ch===2?<Optica id={({'2.1':'refraction','2.2':'2.2','2.3':'2.2','2.4':'2.3'} as Record<string,string>)[s.id]||'2.2'}/>:ch===3?<Optica id={({'3.1':'2.1','3.2':'3.1','3.3':'3.3','3.4':'3.2','3.5':'3.3'} as Record<string,string>)[s.id]||'3.3'}/>:ch===4?<Sensor id={({'4.1':'4.1','4.2':'photon','4.3':'4.2','4.4':'4.3','4.5':'4.3','4.6':'4.4'} as Record<string,string>)[s.id]||'4.1'}/>:ch===5?<Sensor id={({'5.1':'5.1','5.2':'5.2','5.3':'5.2','5.4':'5.4'} as Record<string,string>)[s.id]||'5.1'}/>:ch===6?<Ruido id={['6.1','6.2','6.3'].includes(s.id)?'6.1':s.id==='6.4'?'6.2':'6.5'}/>:s.id==='7.2'?<Ruido id={s.id}/>:ch===7?<Conclusions/>:<div className="sources">{sources.map(([a,b,url])=><a key={a} href={url} target="_blank" rel="noreferrer"><strong>{a}</strong><span>{b}</span></a>)}</div>}</div>
 <div className="lessonMeta">{ch>=2&&ch<=6&&<>{(s.id==='5.1'||s.id==='5.4')&&<button aria-pressed={color} onClick={()=>setColor(v=>!v)}>{color?'Ver en gris':'Ver en color'}</button>}<button onClick={()=>{setEpoch(v=>v+1);setColor(false)}}><Icon type="reset" size={14}/>Reiniciar</button></>}</div></>}
 </main>
 <footer><div className="rail" role="progressbar" aria-label="Progreso general" aria-valuenow={n+1} aria-valuemax={slides.length} aria-valuemin={1}>{slides.map((slide,i)=><span className={i<=n?'done':''} key={slide.id}/>)}</div><div className="footrow"><div className="location"><strong>{pad(n+1)}</strong><small> / {pad(slides.length)}</small></div><div className="arrows"><button aria-label="Anterior" onClick={()=>go(n-1)} disabled={n===0}><Icon type="left" size={18}/></button><button aria-label="Siguiente" onClick={()=>go(n+1)} disabled={n===slides.length-1}><Icon type="right" size={18}/></button></div></div></footer>
 {msg&&<button className="message" onClick={()=>setMsg('')}>{msg}</button>}

 </div>
}
createRoot(document.getElementById('root')!).render(<App/>)

