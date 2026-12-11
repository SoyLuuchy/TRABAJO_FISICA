import type {ReactNode} from 'react'

const colors={metal:'#a3a3a3',glass:'#b0b0b0',light:'#303030'}
const axis=(x:number)=>256-(x-290)*.20
function ring(x:number,r:number,a:number){return [x+r*.54*Math.cos(a),axis(x)+r*(Math.sin(a)+.11*Math.cos(a))]}
function orbit(x:number,r:number,start=0,end=Math.PI*2){return Array.from({length:97},(_,i)=>ring(x,r,start+(end-start)*i/96).join(',')).join(' ')}
function Cylinder({x,r,w,knurl=false}:{x:number,r:number,w:number,knurl?:boolean}){
 const face=Array.from({length:92},(_,i)=>{const a= i*2*Math.PI/92;return <line key={i} x1={ring(x,r,a)[0]} y1={ring(x,r,a)[1]} x2={ring(x+w,r,a)[0]} y2={ring(x+w,r,a)[1]} stroke={knurl?'#a8a8a8':'#7c7c7c'} opacity={knurl?.7:.24} strokeWidth={knurl?.85:.6}/>})
 return <g><polygon points={orbit(x+w,r)} fill="#292929" stroke={colors.metal}/><polygon points={orbit(x,r,Math.PI*.52,Math.PI*1.52)+' '+orbit(x+w,r,Math.PI*1.52,Math.PI*.52)} fill="#252525"/>{face}<polygon points={orbit(x,r)} fill="url(#rim)" stroke="#bababa"/>{[.98,.94,.87,.82,.77].map((s,i)=><polygon key={s} points={orbit(x,r*s)} fill={i===4?'#161616':'none'} stroke={i%2?'#676767':'#9a9a9a'} strokeWidth={.8}/>)}</g>
}
function Glass({x,r}:{x:number,r:number}){
 return <g><polygon points={orbit(x+6,r)} fill="#363636" stroke="#949494"/><polygon points={orbit(x,r)} fill="url(#glass)" stroke={colors.glass} strokeWidth="1.4"/>{[.86,.94].map(s=><polyline key={s} points={orbit(x,r*s)} fill="none" stroke="#9f9f9f" strokeWidth=".7"/>)}<path d={`M ${x} ${axis(x)-r} Q ${x-29} ${axis(x)-4} ${x} ${axis(x)+r}`} fill="none" stroke="#a8a8a8" opacity=".6"/></g>
}
function plate(x:number,y:number,w:number,h:number,inset=0){return `${x+inset},${y+inset} ${x+w-inset},${y-15+inset} ${x+w-inset},${y+h-15-inset} ${x+inset},${y+h-inset}`}
function Label({x,y,children}:{x:number,y:number,children:ReactNode}){return <text x={x} y={y} className="diagramLabel">{children}</text>}
export default function Camera(){return <svg className="camera" viewBox="0 0 640 455" role="img" aria-label="Despiece óptico de un objetivo y un sensor CMOS. Los rayos convergen sobre el sensor.">
<defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#9d9d9d" opacity=".23" strokeWidth=".7"/></pattern><linearGradient id="glass" x2="1" y2=".6" gradientUnits="objectBoundingBox"><stop stopColor="#909090" stopOpacity=".73"/><stop offset=".44" stopColor="#353535"/><stop offset=".74" stopColor="#252525"/><stop offset="1" stopColor="#7c7c7c"/></linearGradient><linearGradient id="rim"><stop stopColor="#373737"/><stop offset=".55" stopColor="#1a1a1a"/><stop offset="1" stopColor="#4b4b4b"/></linearGradient><pattern id="chip" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#646464"/><path d="M4 0H0V4" stroke="#bbbbbb" strokeWidth=".8" fill="none"/></pattern></defs>
<rect x="4" y="12" width="632" height="429" fill="url(#grid)"/><g stroke="#6f6f6f" fill="none" opacity=".6">{[[5,12,1,1],[635,12,-1,1],[5,441,1,-1],[635,441,-1,-1]].map(([x,y,a,b])=><path key={x+'-'+y} d={`M ${x+a*12} ${y} H${x} v${b*12}`}/>)}</g>
<path d={`M12 ${axis(12)} L623 ${axis(623)}`} stroke="#bababa" strokeDasharray="5 6" opacity=".36"/>
<g><polygon points={plate(506,139,92,128)} fill="#292929" stroke="#b2b2b2"/><polygon points={plate(502,136,92,128)} fill="#3b3b3b" stroke="#afafaf"/><polygon points={plate(502,136,92,128,9)} fill="#212121" stroke="#a1a1a1"/><polygon points={plate(502,136,92,128,18)} fill="url(#chip)" stroke="#b9b9b9"/>{Array.from({length:21},(_,i)=><path key={i} d={`M498 ${144+i*5.2} l6 -1 M591 ${128+i*5.2} l6 -1`} stroke="#b6b6b6" strokeWidth="2"/>)}</g>
<path d={`M365 ${axis(365)-64} L550 ${axis(550)} L365 ${axis(365)+64}Z`} fill="#a0a0a0" opacity=".09"/>{[-1,-.5,0,.5,1].map(a=><path key={a} d={`M345 ${axis(345)+a*67} L550 ${axis(550)}`} stroke={colors.light} opacity=".7" strokeWidth="1"/>)}
<Cylinder x={389} w={13} r={67}/><Glass x={365} r={66}/><Glass x={319} r={72}/><Cylinder x={258} w={26} r={83} knurl/><Glass x={233} r={77}/><Cylinder x={142} w={46} r={98} knurl/><Cylinder x={124} w={17} r={101}/><Glass x={118} r={75}/><Cylinder x={82} w={12} r={101}/>
<polygon points={orbit(82,76)} fill="url(#glass)" stroke="#a8a8a8"/>{[.88,.8,.67,.5].map(s=><polygon key={s} points={orbit(82,76*s)} fill="none" stroke="#9d9d9d" opacity=".58" strokeWidth=".8"/>)}
<g stroke="#929292" fill="none" strokeWidth=".9"><path d="M153 167 L179 94 H225"/><path d="M328 173 L357 82 H405"/><path d="M559 261 L580 321 H615"/></g>
<Label x={166} y={83}>Objetivo</Label><Label x={347} y={70}>Lentes</Label><Label x={502} y={346}>Sensor CMOS</Label>
<path d="M228 351 l112 -23 m-5 -3 5 3 -4 5" fill="none" stroke={colors.light}/><text x="231" y="377" className="diagramLabel" fill={colors.light}>Recorrido de la luz</text></svg>}

