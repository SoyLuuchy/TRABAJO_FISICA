import {useEffect, useRef, useState, type ReactNode} from 'react'
import scene from './scene.jpg'
import {bayerFrames, collectPhotons, conversion, expectedElectrons, filterChannel, photonEnergyEV, SILICON_GAP_EV, siliconLimitNm} from './sensorPhysics'
import './sensor.css'

const cyan = '#414141', amber = '#454545', lilac = '#4b4b4b'
const filterColors = ['#da686d', '#70ae86', '#619bd2']
const fmt = (n: number, precision = 0) => n.toLocaleString('es-ES', {maximumFractionDigits:precision})

function Diagram({label, children}: {label:string, children:ReactNode}) {
    return <svg className="sc-diagram" role="img" aria-label={label} viewBox="0 0 640 250">
        <defs>
            <pattern id="sc-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#6d6d6d" strokeOpacity=".12"/></pattern>
            <marker id="sc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L8 5L1 9" stroke="context-stroke" fill="none" strokeWidth="1.5"/></marker>
        </defs>
        <rect width="640" height="250" fill="url(#sc-grid)"/>{children}
    </svg>
}

function Slider({label,value,min,max,step=1,unit='',update}: {label:string,value:number,min:number,max:number,step?:number,unit?:string,update:(value:number)=>void}) {
    return <label className="sc-slider"><span>{label} <output>{fmt(value)} {unit}</output></span>
        <input type="range" min={min} max={max} step={step} value={value} onChange={e=>update(+e.target.value)}/></label>
}

function Options({items,index,select}: {items:string[],index:number,select:(i:number)=>void}) {
    return <div className="sc-options">{items.map((name,i)=><button type="button" key={name} aria-pressed={i===index} onClick={()=>select(i)}>{name}</button>)}</div>
}

function Metric({label,children}:{label:string,children:ReactNode}) {
    return <div><small>{label}</small><strong>{children}</strong></div>
}

function Structure() {
    const [stage, setStage] = useState(0)
    return <><Diagram label={['Encapsulado del sensor con zona fotosensible','Ampliación de la retícula de filtros','Corte del fotosito con microlente y circuito'][stage]}>
        <g key={stage} className="sc-appear">
        {stage===0 && <>
            <rect x="114" y="21" width="303" height="207" rx="8" fill="#c5c5c5" stroke="#767676"/>
            {Array.from({length:28},(_,i)=><path key={i} d={`M${134+i*9.7} 11v10m0 207v10`} stroke="#636363" strokeWidth="3"/>)}
            <rect x="140" y="41" width="249" height="168" fill="#e1e1e1" stroke="#646464" strokeWidth="4"/>
            <rect x="148" y="49" width="233" height="152" fill="#c4c4c4"/>
            <pattern id="sc-silicon" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M7 0H0V7" stroke="#777777" fill="none" strokeWidth=".7"/></pattern>
            <rect x="148" y="49" width="233" height="152" fill="url(#sc-silicon)"/>
            <rect x="320" y="87" width="38" height="38" stroke={amber} fill="none"/>
            <path d="M358 87l81-36h25M391 200l48-30h25" fill="none" stroke="#525252"/>
            <text x="472" y="57">Fotositos</text><text x="472" y="176">Encapsulado</text>
        </>}
        {stage===1 && <>
            {Array.from({length:60},(_,i)=><rect key={i} x={102+i%10*33} y={24+Math.floor(i/10)*33} width="30" height="30" fill={filterColors[filterChannel(i%10,Math.floor(i/10))]} opacity=".87"/>)}
            <rect x="266" y="89" width="33" height="33" fill="none" stroke="#222" strokeWidth="3"/>
            <path d="M298 89l144-32h18" stroke="#222" fill="none"/>
            <text x="466" y="63">Un fotosito</text><text x="460" y="135">Mosaico RGGB</text>
        </>}
        {stage===2 && <>
            {Array.from({length:3},(_,i)=><g key={i} transform={`translate(${62+i*112} 0)`}>
                <path d="M2 79Q56 16 110 79Z" fill="#828282" stroke="#333333"/>
                <rect x="3" y="83" width="106" height="19" fill={filterColors[i]}/>
                <rect x="2" y="108" width="108" height="68" fill="#c5c5c5" stroke="#838383"/>
                <path d="M19 111h73v33q-36 32-73 0z" fill="#888888" stroke={lilac}/>
                <path d="M55 158v30h32v10h19m-50 0v12h43" fill="none" stroke={amber} strokeWidth="2"/>
            </g>)}
            {[['Microlentes',64],['Filtros de color',92],['Fotodiodos',137],['Circuito de lectura',194]].map(([label,y])=><g key={label}><path d={`M389 ${y}h50`} stroke="#636363"/><text x="450" y={Number(y)+6}>{label}</text></g>)}
            <path d="M230 13v29" stroke={amber} strokeWidth="2" markerEnd="url(#sc-arrow)"/>
        </>}</g>
    </Diagram><Options items={['Sensor completo','Matriz de filtros','Corte del fotosito']} index={stage} select={setStage}/></>
}

function EnergyBands() {
    const [wave, setWave] = useState(650)
    const [event, setEvent] = useState(0)
    const energy = photonEnergyEV(wave)
    const possible = energy >= SILICON_GAP_EV
    return <><Diagram label="Diagrama de energía del silicio y excitación de un electrón">
        <path d="M62 218V25" fill="none" stroke="#3a3a3a" markerEnd="url(#sc-arrow)"/>
        <text transform="translate(40 154) rotate(-90)" textAnchor="middle">Energía</text>
        <rect x="82" y="28" width="445" height="65" fill="#c1c1c1"/><rect x="82" y="166" width="445" height="62" fill="#c3c3c3"/>
        <path d="M82 93h445M82 166h445" stroke="#484848"/>
        <text x="101" y="63">Banda de conducción</text><text x="101" y="204">Banda de valencia</text>
        <text x="102" y="137" className="sc-muted">Banda prohibida</text>
        <path d="M541 93h12m-6 0v73m-6 0h12" stroke={amber} fill="none"/><text x="558" y="135" fill={amber}>1,12 eV</text>
        <g key={wave+'-'+event}>
        <g className="sc-photon-pulse"><path d="M296 152q4-8 8 0t8 0t8 0t8 0t8 0" fill="none" stroke={amber} strokeWidth="2.5"/><text x="284" y="146" fill={amber}>hν</text></g>
        {possible ? <>
            <circle cx="380" cy="170" r="10" fill="none" stroke={amber} strokeWidth="3"/>
            <path d="M380 153V103" stroke={cyan} strokeWidth="2" strokeDasharray="4 4" markerEnd="url(#sc-arrow)"/>
            <circle cx="380" cy="83" r="9" fill={cyan} className="sc-promote"/>
        </> : <><circle cx="380" cy="170" r="9" fill={cyan}/><path d="M380 151v-24" stroke={amber} strokeDasharray="3 4"/><path d="M373 116l14 14m0-14l-14 14" stroke={amber}/></>}
        </g>
    </Diagram>
    <div className="sc-controls"><Slider label="Longitud de onda" value={wave} min={400} max={1300} unit="nm" update={setWave}/><button type="button" onClick={()=>setEvent(event+1)}>Enviar fotón</button></div>
    <div className="sc-metrics"><Metric label="Energía del fotón">{fmt(energy,3)} eV</Metric><Metric label="Umbral del silicio">{fmt(Math.round(siliconLimitNm))} nm</Metric><Metric label="Transición">{possible?'Posible':'Energía insuficiente'}</Metric></div>
    <small className="sc-caveat">La probabilidad de absorción depende también de la longitud de onda y del espesor del silicio.</small></>
}

function Junction() {
    const [event, setEvent] = useState(0)
    return <><Diagram label="Campo eléctrico dirigido de N a P; el electrón se desplaza a N y el hueco a P">
        <rect x="38" y="57" width="282" height="142" fill="#d0d0d0" stroke="#a1a1a1"/>
        <rect x="320" y="57" width="282" height="142" fill="#cccccc" stroke="#979797"/>
        <rect x="262" y="57" width="116" height="142" fill="#a7a7a7" fillOpacity=".42" stroke="#5a5a5a" strokeDasharray="5 5"/>
        <text x="64" y="91">Región P</text><text x="492" y="91">Región N</text>
        {[80,105,154,180].map(y=><g key={y}><text x="279" y={y} fill={lilac}>−</text><text x="344" y={y} fill={amber}>+</text></g>)}
        <path d="M390 34H250" stroke="#363636" strokeWidth="3" markerEnd="url(#sc-arrow)"/><text x="406" y="39" fill="#363636">Campo E</text>
        <path d="M312 130H162M328 130h150" stroke="#4c4c4c" strokeDasharray="4 6" fill="none"/>
        <g key={event}>
            <g className="sc-hole"><circle cx="155" cy="130" r="13" fill="#cecece" stroke={amber} strokeWidth="2"/><text x="155" y="136" textAnchor="middle" fill={amber}>+</text></g>
            <g className="sc-electron"><circle cx="485" cy="130" r="13" fill="#c5c5c5" stroke={cyan} strokeWidth="2"/><text x="485" y="136" textAnchor="middle" fill={cyan}>−</text></g>
        </g>
        <text x="155" y="174" textAnchor="middle" fill={amber}>Hueco</text><text x="485" y="174" textAnchor="middle" fill={cyan}>Electrón</text>
        <text x="320" y="229" textAnchor="middle">Región de agotamiento · iones fijos</text>
    </Diagram><div className="sc-controls"><button type="button" onClick={()=>setEvent(event+1)}>Generar par electrón-hueco</button></div></>
}

function Efficiency() {
    const [count, setCount] = useState(80), [eta, setEta] = useState(65)
    const [draws, setDraws] = useState(()=>collectPhotons(80,.65))
    function expose(n:number, efficiency:number) {setDraws(collectPhotons(n,efficiency/100))}
    return <><Diagram label="Sucesos individuales de recogida de electrones en una exposición">
        <text x="48" y="32">Una exposición simulada</text>
        {draws.map((detected,i)=><circle key={i} cx={54+i%20*28} cy={62+Math.floor(i/20)*29} r="7" fill={detected?cyan:'none'} stroke={detected?cyan:'#8d8d8d'} strokeWidth="1.5"/>)}
        <circle cx="55" cy="223" r="5" fill={cyan}/><text x="69" y="229">Electrón recogido</text>
        <circle cx="304" cy="223" r="5" fill="none" stroke="#6f6f6f"/><text x="318" y="229">Fotón sin carga recogida</text>
    </Diagram>
    <div className="sc-controls"><Slider label="Fotones incidentes" min={1} max={100} value={count} update={n=>{setCount(n);expose(n,eta)}}/>
        <Slider label="Eficiencia cuántica" min={0} max={100} unit="%" value={eta} update={n=>{setEta(n);expose(count,n)}}/>
        <button type="button" onClick={()=>expose(count,eta)}>Nueva muestra</button></div>
    <div className="sc-metrics"><Metric label="Media esperada">{fmt(expectedElectrons(count,eta/100),2)} e⁻</Metric><Metric label="Esta exposición">{draws.filter(Boolean).length} e⁻</Metric></div></>
}

const DEMO_WIDTH = 128
const DEMO_HEIGHT = 80

function Bayer({initial=0}:{initial?:number}={}) {
    const [mode, setMode] = useState(initial)
    const [frames, setFrames] = useState<ImageData[]>([])
    const [failed, setFailed] = useState(false)
    const main = useRef<HTMLCanvasElement>(null)
    const detail = useRef<HTMLCanvasElement>(null)
    useEffect(()=>{
        const im = new Image()
        im.onload = ()=>{
            const canvas = document.createElement('canvas')
            canvas.width = DEMO_WIDTH
            canvas.height = DEMO_HEIGHT
            const ctx = canvas.getContext('2d')
            if (!ctx) {setFailed(true); return}
            const scale = Math.max(DEMO_WIDTH/im.width, DEMO_HEIGHT/im.height)
            ctx.drawImage(im,(DEMO_WIDTH-im.width*scale)/2,(DEMO_HEIGHT-im.height*scale)/2,im.width*scale,im.height*scale)
            const original = ctx.getImageData(0,0,DEMO_WIDTH,DEMO_HEIGHT)
            const {mosaic,rgb} = bayerFrames(original.data,DEMO_WIDTH,DEMO_HEIGHT)
            setFrames([original,new ImageData(mosaic,DEMO_WIDTH,DEMO_HEIGHT),new ImageData(rgb,DEMO_WIDTH,DEMO_HEIGHT)])
        }
        im.onerror = ()=>setFailed(true)
        im.src = scene
        return ()=>{im.onload=null; im.onerror=null}
    },[])
    useEffect(()=>{
        if (!frames[mode]) return
        main.current?.getContext('2d')?.putImageData(frames[mode],0,0)
        detail.current?.getContext('2d')?.putImageData(frames[mode],-(DEMO_WIDTH/2-4),-(DEMO_HEIGHT/2-4))
    },[frames,mode])
    return <><div className="sc-bayer">
        <figure><div className="sc-main-frame"><canvas role="img" aria-label="Fotografía de demostración en la fase seleccionada" ref={main} width={DEMO_WIDTH} height={DEMO_HEIGHT}/><span className="sc-crop"/></div></figure>
        <figure><div className="sc-detail-frame"><canvas role="img" aria-label="Detalle central de ocho por ocho píxeles" ref={detail} width="8" height="8"/></div></figure>
    </div>{failed && <p role="alert">No se ha podido abrir la fotografía de demostración.</p>}
    <Options index={mode} select={setMode} items={['Fotografía original','Captura Bayer','Reconstrucción RGB']}/>
    <div className="sc-filter-key"><span className="sc-quartet">{[0,1,1,2].map((c,i)=><i key={i} style={{background:filterColors[c]}}/>)}</span>
        <span>RGGB</span><span>Rojo 25 %</span><span>Verde 50 %</span><span>Azul 25 %</span></div></>
}

function Digitization() {
    const [bits, setBits] = useState(3)
    const [electrons, setElectrons] = useState(5000)
    const {charge,voltage,levels,code} = conversion(electrons,10e-15,0.2,bits)
    const count = Math.min(256,levels)
    const x = 81 + Math.min(voltage/0.2,1)*478
    // At high depth, subpixel steps merge on the projector.
    const graph = Array.from({length:count},(_,i)=>{
        const y = 136 - (i/(count-1))*96
        return `${i?'V'+y:'M81 '+y}H${81+(i+1)*478/count}`
    }).join('')
    return <><div className="sc-process" aria-label="Cadena de conversión">{['Electrones','Carga','Voltaje','ADC','Datos'].map((v,i)=><span key={v}>{i>0&&<b aria-hidden="true">→</b>}{v}</span>)}</div>
    <Diagram label="Respuesta escalonada del ADC y rampa gris cuantizada">
        <path d="M75 26v114h499" fill="none" stroke="#747474"/><text x="77" y="23">Código digital</text><text x="575" y="146">V</text>
        <path d="M81 136L559 40" stroke="#4c4c4c" strokeDasharray="4 5"/>
        <path d={graph} stroke={cyan} strokeWidth="2.5" fill="none"/>
        <path d={`M${x} 140V${136-code/(levels-1)*96}`} stroke={amber} strokeDasharray="4 4"/>
        <circle cx={x} cy={136-code/(levels-1)*96} r="5" fill={amber}/>
        <text x="70" y="163">0 V</text><text x="527" y="163">0,2 V</text>
        {Array.from({length:count},(_,i)=><rect key={i} x={81+i*478/count} y="179" width={478/count+.12} height="27" fill={`hsl(0 0% ${100*i/(count-1)}%)`}/>)}
        <text x="81" y="232">Rampa cuantizada</text><text x="559" y="232" textAnchor="end">{fmt(levels)} niveles</text>
    </Diagram>
    <div className="sc-controls"><Slider label="Profundidad" value={bits} min={1} max={14} unit="bits" update={setBits}/><Slider label="Electrones recogidos" value={electrons} min={0} max={12500} step={100} unit="e⁻" update={setElectrons}/></div>
    <div className="sc-metrics"><Metric label="Carga |Q|">{fmt(charge*1e15,3)} fC</Metric><Metric label="Voltaje · C = 10 fF">{fmt(voltage*1000,1)} mV</Metric><Metric label="Código ADC">{code.toString(2).padStart(bits,'0')}₂</Metric></div></>
}

export default function Sensor({id}:{id:string}) {
    const screens:Record<string,()=>ReactNode> = {'5.4':()=> <Bayer initial={2}/>,photon:Photon,'4.1':Structure,'4.2':EnergyBands,'4.3':Junction,'4.4':Efficiency,'5.1':Bayer,'5.2':Digitization}
    const Screen = screens[id]
    return Screen ? <section className="sc-lab"><Screen/></section> : null
}

function Photon(){
 const [wave,set]=useState(550)
 const [running,toggle]=useState(true)
 const energy=photonEnergyEV(wave)
 return <><svg className="photon" viewBox="0 0 640 248" aria-label="Ondas de igual velocidad. A menor longitud de onda, mayor energía por fotón.">
 {[wave,650].map((nm,i)=>{
 const period=nm/5
 return <g key={i} transform={'translate(0 '+(i*124)+')'}>
 <text x="12" y="21">{i?'Referencia':'Fotón seleccionado'} · {nm} nm</text>
 <text x="624" y="21" textAnchor="end" fontWeight="600">{fmt(photonEnergyEV(nm),2)} eV</text>
 <svg x="12" y="30" width="612" height="59" overflow="hidden">
 <path d="M0 30H612" stroke="#ccc"/>
 <path d={Array.from({length:450},(_,j)=>(j?'L':'M')+(j*2-220)+' '+(30-23*Math.sin(j*4*Math.PI/period))).join(' ')} fill="none" stroke={i?'#888':'#151515'} strokeWidth="2.5" style={{'--period':period+'px',animationDuration:period/75+'s',animationPlayState:running?'running':'paused'} as React.CSSProperties} className="waveTravel"/>
 </svg><path d={'M12 92v10m0-5h'+period+'v-5m0 5v5'} stroke="#333" fill="none"/><text x={22+period} y="102">λ</text></g>})}</svg>
 <div className="sc-controls"><Slider label="Longitud de onda" value={wave} min={400} max={780} unit="nm" update={set}/><button onClick={()=>toggle(!running)}>{running?'Pausar':'Reanudar'}</button></div>
 <div className="sc-options">{[400,450,550,650].map(n=><button key={n} aria-pressed={wave===n} onClick={()=>set(n)}>{n} nm</button>)}</div>
 <div className="sc-metrics"><Metric label="Frecuencia">{fmt(299792.458/wave,1)} THz</Metric><Metric label="Energía por fotón">{fmt(energy,2)} eV</Metric><Metric label="Respecto a 650 nm">{fmt(650/wave,2)} ×</Metric></div></>
}
