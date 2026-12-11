import {useEffect,useState} from 'react'

export default function LightPath(){
 const [playing,setPlaying]=useState(false),[progress,setProgress]=useState(0)
 useEffect(()=>{
  if(!playing)return
  let frame=0,last=0
  const tick=(now:number)=>{if(last)setProgress(p=>{const next=p+(now-last)/7000;if(next>=1){setPlaying(false);return 1}return next});last=now;frame=requestAnimationFrame(tick)}
  frame=requestAnimationFrame(tick)
  return()=>cancelAnimationFrame(frame)
 },[playing])
 const lightX=22+Math.min(progress/.68,1)*356
 const signalX=395+Math.max(0,(progress-.68)/.32)*175
 return <section className="lightPath" aria-label="Recorrido de la luz por una cámara, modelo esquemático">
  <svg viewBox="0 0 640 300" role="img" aria-label="La luz atraviesa las lentes, el diafragma y el obturador antes de llegar al sensor; después se convierte en señal y datos">
   <path d="M145 58H420V32h105v236H420v-36H145Z" fill="#fafafa" stroke="#333" strokeWidth="2"/>
   <path d="M100 77v146M160 77v146" stroke="#777" strokeWidth="6"/>
   <ellipse cx="125" cy="150" rx="8" ry="48" fill="#ddd" stroke="#333"/>
   <ellipse cx="178" cy="150" rx="8" ry="38" fill="#ddd" stroke="#333"/>
   <path d="M235 92v45m0 26v45" stroke="#333" strokeWidth="7"/>
   <path d={progress%1<.78?'M300 92v116':'M300 92v43m0 27v46'} stroke="#555" strokeWidth="4"/>
   <rect x="380" y="91" width="10" height="118" fill="#222"/>
   <rect x="455" y="106" width="44" height="88" fill="#e6e6e6" stroke="#333"/>
   <path d="M390 150h64m45 0h54" fill="none" stroke="#555" strokeDasharray="5 5"/>
   {progress<.7&&[118,150,182].map(y=><circle key={y} cx={lightX} cy={y-(y-150)*Math.min(progress*1.5,.7)} r="5" fill="#222"/>)}
   {progress>=.7&&<circle cx={signalX} cy="150" r="6" fill="#222"/>}
   <g fontFamily="Montserrat,Arial,sans-serif" fontSize="12" fill="#333" textAnchor="middle">
    <text x="52" y="250">Luz</text><text x="136" y="250">Objetivo</text><text x="235" y="250">Diafragma</text><text x="300" y="250">Obturador</text><text x="384" y="250">Sensor</text><text x="477" y="250">Señal</text><text x="565" y="250">Datos</text>
   </g>
  </svg>
  <div className="pathControls"><button onClick={()=>{if(progress>=1)setProgress(0);setPlaying(v=>!v)}}>{playing?'Pausar':progress>=1?'Repetir':'Iniciar'}</button><button onClick={()=>{setPlaying(false);setProgress(0)}}>Reiniciar</button><span>{progress<.68?'Radiación luminosa':progress<.9?'Señal eléctrica':'Datos digitales'}</span></div>
 </section>
}
