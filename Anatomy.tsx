import {useEffect,useState} from 'react'
import scene from './scene.jpg'
const names=['Grupos de lentes','Diafragma','Obturador','Sensor CMOS','Procesador de imagen']
const detail=['Las lentes refractan la luz y forman la imagen sobre el sensor.','La abertura regula la cantidad de luz que atraviesa el objetivo.','Las cortinillas delimitan el tiempo que recibe luz el sensor.','Los fotodiodos convierten los fotones absorbidos en carga eléctrica.','El procesador trabaja con las muestras digitalizadas para construir la imagen.']
export function History(){
 const [split,setSplit]=useState(48)
 return <figure className="photoStudy">
   <div className="studyFormat"><span>Negativo en película</span><span>Imagen digital</span></div>
   <div className="studyFrame" style={{'--split':split+'%'} as React.CSSProperties}>
     <img src={scene} alt="Retrato de Eileen Collins comparado en negativo y en positivo"/>
     <div className="filmHalf" aria-hidden="true"><img src={scene} alt=""/></div>
     <div className="studyRule" aria-hidden="true"><b>‹ ›</b></div>
     <input type="range" min="0" max="100" value={split} aria-label="Comparar negativo y positivo" aria-valuetext={split+' % en negativo'} onChange={e=>setSplit(Number(e.target.value))}/>
   </div>
   
 </figure>
}
export function Anatomy(){
 const [active,select]=useState(-1),[playing,play]=useState(false),[time,tick]=useState(0)
 useEffect(()=>{if(!playing)return;let raf=0,last=0;function frame(now:number){if(last){const dt=Math.min(now-last,100);tick(t=>(t+dt/5500)%1)}last=now;raf=requestAnimationFrame(frame)}raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)},[playing])
 const positions=[110,219,368,418,494], shutterOpen=time<.72
 return <section className="anatomy"><h3 className="anatomyLabel">Canon EOS R6 Mark II · corte transversal</h3>
 <svg viewBox="0 0 570 172" role="group" aria-label="Corte transversal esquemático"><path d="M25 42H275l18 11h30V32h39l9-15h55l13 15h65l13 12v105H327v-19h-35l-18 9H25Z" fill="#eee" stroke="#222" strokeWidth="2"/><path d="M27 89h391" stroke="#888" strokeDasharray="4 5"/>
 {positions.map((x,i)=><g key={i} role="button" aria-label={names[i]} aria-pressed={i===active} tabIndex={0} onClick={()=>select(active===i?-1:i)} onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();select(i)}}} style={{cursor:'pointer'}}><rect x={x-(i===0?78:20)} y="40" width={i===0?150:40} height="95" fill="transparent"/><g className={active===i?'picked':active<0?'':'dimmed'}>{i===0?[56,88,146,170].map((v,j)=><ellipse key={v} cx={v} cy="89" rx={j%2?5:10} ry="38" fill="#ccc" stroke="#222"/>):i===1?<path d="M219 45v32m0 25v31" stroke="#222" strokeWidth="8"/>:i===2?<path d={shutterOpen?'M368 52v14m0 47v14':'M368 52v75'} stroke="#444" strokeWidth="4"/>:i===3?<rect x="418" y="52" width="7" height="75" fill="#333"/>:<rect x="481" y="104" width="26" height="23" fill="#555"/>}</g><text fontWeight={active===i?750:400} x={x} y="163" textAnchor="middle">{i+1}</text></g>)}
 <g pointerEvents="none">{time<.68?[65,89,113].map((y,i)=>{const x=28+390*time/.68;return <circle key={i} cx={x} cy={y+(89-y)*Math.max(0,(x-170)/248)} r="3.5"/>}):<><path d="M425 89h27v26h29" fill="none" stroke="#111" strokeDasharray="3 3"/><text x="479" y="98">{time>.86?'1010':'ΔV'}</text></>}</g></svg>
 <div className="partList">{names.map((n,i)=><button key={n} aria-pressed={active===i} onClick={()=>select(active===i?-1:i)}>{i+1}. {n}</button>)}</div><div className="partDetail" aria-live="polite">{active>=0?detail[active]:''}</div><div className="anatomyFoot"><small>Modelo esquemático · sin escala</small><button onClick={()=>play(!playing)}>{playing?'Pausar':'Iniciar recorrido'}</button></div></section>}
