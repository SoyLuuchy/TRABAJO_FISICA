import {useEffect, useRef, useState} from 'react';
import {airyDiameterUm, airyIntensity, exposure, FIRST_AIRY_ZERO, photon, rayleighRad, spectralRGB, thinLens} from './optics';
import scene from './scene.jpg';
import './optica.css';

const ink = '#161616', graphite = '#535353', silver = '#767676';
const format = (n: number, digits = 2) => n.toLocaleString('es-ES', {maximumFractionDigits: digits});
const fixed = (n: number, digits = 2) => n.toLocaleString('es-ES', {minimumFractionDigits: digits, maximumFractionDigits: digits});

function Slider({name, value, display, min, max, step = 1, set}: {
    name: string; value: number; display: string; min: number; max: number; step?: number; set: (n: number) => void;
}) {
    return <label className="op-slide"><span>{name}<output>{display}</output></span>
        <input type="range" min={min} max={max} step={step} value={value}
            aria-label={name} aria-valuetext={display} onChange={e => set(Number(e.target.value))}/></label>;
}
function Metric({name, value}: {name: string; value: string}) {
    return <div><small>{name}</small><strong>{value}</strong></div>;
}

function Refraction() {
    const [theta,setTheta]=useState(40),[n2,setN2]=useState(1.5);
    const theta2=Math.asin(Math.sin(theta*Math.PI/180)/n2)*180/Math.PI;
    const pt=(angle:number,dir:number)=>{
        const r=angle*Math.PI/180;
        return `${270+dir*118*Math.sin(r)},${132+dir*118*Math.cos(r)}`;
    };
    return <><div className="op-view"><svg viewBox="0 0 540 258" role="img" aria-label="Rayo que se refracta al pasar del aire al vidrio">
        <path d="M8 132H532" className="op-axis"/><path d="M270 25V238" stroke="#888" strokeDasharray="5 5"/>
        <path d={`M${pt(theta,-1)}L270 132L${pt(theta2,1)}`} fill="none" stroke={ink} strokeWidth="3"/>
        <circle cx="270" cy="132" r="4" fill={ink}/>
        <path d={`M270 132m0 -50 A50 50 0 0 0 ${270-50*Math.sin(theta*Math.PI/180)} ${132-50*Math.cos(theta*Math.PI/180)}`} fill="none" stroke={graphite}/>
        <text x="24" y="36">Aire · n₁ = 1</text><text x="24" y="222">Vidrio · n₂ = {format(n2,2)}</text>
        <text x="178" y="104">θ₁ = {theta}°</text><text x="300" y="202">θ₂ = {format(theta2,1)}°</text>
        <text x="270" y="18" textAnchor="middle">Normal</text>
    </svg></div><div className="op-controls">
        <Slider name="Ángulo de incidencia" value={theta} display={theta+'°'} min={0} max={80} set={setTheta}/>
        <Slider name="Índice del segundo medio" value={n2} display={format(n2,2)} min={1} max={1.8} step={0.01} set={setN2}/>
    </div><div className="op-readouts"><Metric name="Índice del aire" value="1,00"/><Metric name="Índice del medio" value={format(n2,2)}/><Metric name="Ángulos desde la normal" value={`${theta}° → ${format(theta2,1)}°`}/></div></>;
}

function Light() {
    const [nm, setNm] = useState(550);
    const color = 'rgb(' + spectralRGB(nm).join(',') + ')';
    const {energyEv, energyJ, frequencyHz} = photon(nm);
    const period = nm * 0.22;
    const wave = Array.from({length: 541}, (_, x) => x + ',' + (74 - 39 * Math.sin(x / period * 2 * Math.PI))).join(' ');
    return <><div className="op-view spectrum"><svg viewBox="0 0 540 192" aria-label="Onda y detecciones localizadas de fotones" role="img">
        <defs><linearGradient id="visibleSpectrum">{[380,440,470,490,510,535,570,590,630,700,780].map(k =>
            <stop key={k} offset={(k-380)/400} stopColor={'rgb('+spectralRGB(k).join(',')+')'}/>)}</linearGradient></defs>
        <text x="12" y="21">Campo ondulatorio</text>
        <path d="M0 74H540" className="op-axis"/>
        <polyline points={wave} fill="none" stroke={color} strokeWidth="2.8"/>
        <path d={'M0 127H'+period+'m0 -5v10M1 122v10'} stroke={color} fill="none"/>
        <text x={period / 2} y="145" textAnchor="middle">λ</text>
        <g transform="translate(200 118)"><text x="0" y="7">Detecciones</text>{[120,174,208,295].map((x,i) =>
            <circle className="op-photon" style={{animationDelay:i * -.53+'s'}} key={x} cx={x} cy="3" r="5" fill={color}/>)}</g>
        <rect x="10" y="158" width="520" height="9" fill="url(#visibleSpectrum)"/>
        <path d={'M'+(10+520*(nm-380)/400)+' 153v19'} stroke="#fff" strokeWidth="2"/>
        <text x="10" y="187">380 nm</text><text x="530" y="187" textAnchor="end">780 nm</text>
        </svg></div>
        <div className="op-controls"><Slider name="Longitud de onda" value={nm} display={nm+' nm'} min={380} max={780} set={setNm}/></div>
        <div className="op-readouts"><Metric name="Frecuencia" value={fixed(frequencyHz/1e12,1)+' THz'}/><Metric name="Energía por fotón" value={fixed(energyJ/1e-19)+' × 10⁻¹⁹ J'}/><Metric name="Equivalente" value={fixed(energyEv)+' eV'}/></div></>;
}

function Lens() {
    const [f, setF] = useState(50), [obj, setObj] = useState(135);
    const {imageMm, magnification} = thinLens(f, obj);
    const finite = Number.isFinite(imageMm);
    const origin = 278, base = 136;
    const xScale = 235 / Math.max(obj, f, finite ? Math.min(Math.abs(imageMm), 3 * obj) : 0);
    const height = finite ? Math.max(12, Math.min(42, 91 / Math.abs(magnification))) : 42;
    const x = (mm: number) => origin + mm * xScale;
    const y = (h: number) => base - h;
    const right = (547-origin)/xScale;
    const imageOnScreen = finite && x(imageMm) > 5 && x(imageMm) < 535 && Math.abs(magnification * height) < 115;
    function arrow(px: number, h: number, color: string) {
        const tip = y(h), d = Math.sign(h);
        return <g stroke={color} strokeWidth="3" fill="none"><path d={'M'+px+' '+base+'V'+tip+'m-5 '+(d*8)+'l5 '+(-d*8)+' 5 '+(d*8)}/></g>;
    }
    const source = x(-obj)+','+y(height);
    const third = obj === f ? 0 : -height * f/(obj-f);
    return <><div className="op-view"><svg viewBox="0 0 550 258" role="img" aria-label="Diagrama de rayos de la lente delgada">
        <defs><clipPath id="rayArea"><rect x="1" y="28" width="547" height="202"/></clipPath></defs>
        <line x1="0" x2="550" y1={base} y2={base} className="op-axis"/>
        {[-f,f].map((p,i)=><g key={i}><circle cx={x(p)} cy={base} r="3" fill="#444"/><text x={x(p)} y={base+18} textAnchor="middle">{i?'F′':'F'}</text></g>)}
        <g clipPath="url(#rayArea)" fill="none" strokeWidth="1.8">
            <polyline points={source+' '+origin+','+y(height)+' 547,'+y(height*(1-right/f))} stroke={ink}/>
            <polyline points={source+' '+origin+','+base+' 547,'+y(-height*right/obj)} stroke={graphite}/>
            {obj !== f && Math.abs(third)<95 && <polyline points={source+' '+origin+','+y(third)+' 547,'+y(third)} stroke={silver}/>}
            {imageMm<0 && <g strokeDasharray="5 5" opacity=".8"><path d={'M'+origin+' '+y(height)+'L'+x(imageMm)+' '+y(magnification*height)} stroke={ink}/>
                <path d={'M'+origin+' '+base+'L'+x(imageMm)+' '+y(magnification*height)} stroke={graphite}/></g>}
        </g>
        <path d={'M'+origin+' 31q-17 105 0 201q17 -96 0 -201Z'} fill="#77777726" stroke={graphite}/>
        {arrow(x(-obj),height,ink)}
        {imageOnScreen && arrow(x(imageMm),magnification*height,graphite)}
        <text x="10" y="19" style={{fill:ink}}>Objeto</text><text x="540" y="19" textAnchor="end" style={{fill:graphite}}>{!finite?'Rayos emergentes paralelos':imageOnScreen?'Imagen':'Imagen fuera de campo'}</text>
        <text x="275" y="252" textAnchor="middle">Lente delgada · aproximación paraxial</text>
        </svg></div>
        <div className="op-controls"><Slider name="Distancia focal" value={f} display={f+' mm'} min={25} max={100} step={5} set={setF}/>
        <Slider name="Distancia del objeto" value={obj} display={obj+' mm'} min={20} max={250} step={5} set={setObj}/></div>
        <div className="op-readouts"><Metric name="Imagen" value={!finite?'En el infinito':imageMm>0?'Real · invertida':'Virtual · derecha'}/><Metric name="Posición" value={finite?format(imageMm,1)+' mm':'∞'}/><Metric name="Aumento" value={finite?fixed(magnification)+' ×':'Sin plano finito'}/></div></>;
}

/** Treat the demonstration JPEG as an sRGB scene proxy; exposure acts in linear light. */
function ExposurePhoto({gain}: {gain: number}) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const [original, setOriginal] = useState<ImageData | null>(null);
    useEffect(() => {
        const image = new Image();
        image.onload = () => {
            const temp = document.createElement('canvas');
            temp.width = 480; temp.height = 250;
            const ctx = temp.getContext('2d');
            if (!ctx) return;
            const scale = Math.max(temp.width/image.width, temp.height/image.height);
            ctx.drawImage(image,(temp.width-image.width*scale)/2,(temp.height-image.height*scale)/2,image.width*scale,image.height*scale);
            setOriginal(ctx.getImageData(0,0,temp.width,temp.height));
        };
        image.src = scene;
        return () => {image.onload = null;};
    }, []);
    useEffect(() => {
        const ctx = canvas.current?.getContext('2d');
        if (!ctx || !original) return;
        const lut = Array.from({length:256}, (_,i) => {
            const s = i/255;
            const linear = gain*(s <= 0.04045 ? s/12.92 : ((s+0.055)/1.055)**2.4);
            return 255 * (linear<=0.0031308 ? 12.92*linear : 1.055*linear**(1/2.4)-0.055);
        });
        const frame = ctx.createImageData(original.width,original.height);
        for(let i=0;i<frame.data.length;i+=4) {
            for(let c=0;c<3;c++) frame.data[i+c]=lut[original.data[i+c]];
            frame.data[i+3]=255;
        }
        ctx.putImageData(frame,0,0);
    }, [gain, original]);
    return <canvas aria-label="Fotografía de demostración con exposición simulada" width="480" height="250" ref={canvas}/>;
}

function Exposure() {
    const [n,setN]=useState(4), [index,setIndex]=useState(4);
    const times=[2000,1000,500,250,125,60,30,15,8];
    const {relative,stops}=exposure(n,1/times[index]);
    const r=56*1.8/n;
    return <><div className="op-exposure"><div className="op-iris"><svg viewBox="0 0 160 160" aria-label="Diafragma, diámetro proporcional a 1/N" role="img">
        <circle cx="80" cy="80" r="70" fill="#ddd" stroke="#888"/>{Array.from({length:9},(_,i)=><path key={i}
            transform={'rotate('+40*i+' 80 80)'} d={'M80 '+(80-r)+'Q101 '+(68-r)+' 109 18'} fill="none" stroke="#888"/>)}
        <circle cx="80" cy="80" r={r} fill="#171717" stroke={ink}/>
        <path d={'M'+(80-r)+' 80h'+2*r} stroke='white'/></svg></div>
        <div className="op-photo"><ExposurePhoto gain={relative}/></div></div>
        <div className="op-controls"><Slider name="Apertura" value={n} display={'f/'+format(n,1)} min={1.8} max={22} step={0.1} set={setN}/>
            <Slider name="Tiempo de exposición" value={index} display={'1/'+times[index]+' s'} min={0} max={times.length-1} set={setIndex}/></div>
        <div className="op-readouts"><Metric name="Luz relativa" value={format(relative,3)+' ×'}/><Metric name="Pasos de luz (Δlog₂ H)" value={(stops>0?'+':'')+fixed(stops)+' EV'}/><Metric name="Referencia" value="f/4 · 1/125 s"/></div></>;
}

type Curve = {fn: (x: number) => number; color:string; dash?:string};
type Marker = {x:number; y:number; color:string};

function CurvePlot({min,max,yMax,xTicks,yTicks,xTitle,yTitle,curves,markers=[]}: {
    min:number; max:number; yMax:number; xTicks:number[]; yTicks:number[];
    xTitle:string; yTitle:string; curves:Curve[]; markers?:Marker[];
}) {
    const left=34, right=290, top=24, bottom=119;
    const px=(v:number)=>left+(v-min)/(max-min)*(right-left);
    const py=(v:number)=>bottom-v/yMax*(bottom-top);
    return <svg viewBox="0 0 310 160" className="op-graph" role="img" aria-label={yTitle+' frente a '+xTitle}>
        <text x="12" y="13">{yTitle}</text>
        {yTicks.map(t=><g key={t}><path d={'M'+left+' '+py(t)+'H'+right} className="op-grid"/>
            <text x={left-5} y={py(t)+4} textAnchor="end">{format(t,1)}</text></g>)}
        {xTicks.map(t=><g key={t}><path d={'M'+px(t)+' '+top+'V'+bottom} className="op-grid"/>
            <text x={px(t)} y={bottom+15} textAnchor="middle">{format(t,1)}</text></g>)}
        {curves.map((curve,i)=><polyline key={i} points={Array.from({length:251},(_,j)=>{
            const x=min+j/250*(max-min);
            return px(x).toFixed(2)+','+py(curve.fn(x)).toFixed(2);
        }).join(' ')} stroke={curve.color} fill="none" strokeWidth="2" strokeDasharray={curve.dash}/>)}
        {markers.map((m,i)=><circle key={i} cx={px(m.x)} cy={py(m.y)} r="4.3" fill={m.color} stroke="#222" strokeWidth="1.5"/>)}
        <text textAnchor="middle" x={(left+right)/2} y="154">{xTitle}</text>
        </svg>;
}

export function DiameterGraph({wavelength,aperture,secondAperture}: {wavelength:number; aperture:number; secondAperture?:number}) {
    const diameter=(n:number)=>airyDiameterUm(wavelength,n);
    const marks=[{x:aperture,y:diameter(aperture),color:ink}];
    if(secondAperture!==undefined) marks.push({x:secondAperture,y:diameter(secondAperture),color:graphite});
    return <CurvePlot min={0} max={22} yMax={40} xTicks={[0,4,8,16,22]} yTicks={[0,10,20,30,40]} xTitle="Número f" yTitle="Diámetro de Airy (µm)" curves={[{fn:diameter,color:silver}]} markers={marks}/>;
}

// Table lookup is confined to the raster display. Plots use the analytical model directly.
let intensityLut: Float32Array | undefined;
function rasterIntensity(x:number) {
    intensityLut ??= Float32Array.from({length:24001},(_,i)=>airyIntensity(i/100));
    const i=Math.min(x*100,intensityLut.length-2), index=Math.floor(i);
    return intensityLut[index]+(i-index)*(intensityLut[index+1]-intensityLut[index]);
}
function Pattern({radius,color,separation,pitch,alt}: {
    radius:number; color:[number,number,number]; separation?:number; pitch?:number; alt:string;
}) {
    const ref=useRef<HTMLCanvasElement>(null);
    const [red,green,blueCh]=color;
    useEffect(()=>{
        const ctx=ref.current?.getContext('2d');
        if(!ctx) return;
        const w=260, h=192, img=ctx.createImageData(w,h);
        const displacement=separation===undefined?0:separation*radius/2;
        for(let y=0;y<h;y++) for(let x=0;x<w;x++){
            const cx=x+.5-w/2, cy=y+.5-h/2, scale=FIRST_AIRY_ZERO/radius;
            let intensity=rasterIntensity(Math.hypot(cx+displacement,cy)*scale);
            if(separation!==undefined) intensity+=rasterIntensity(Math.hypot(cx-displacement,cy)*scale);
            const tone=Math.min(1,intensity/(separation===undefined?1:2))**0.36;
            const i=4*(y*w+x);
            img.data[i]=8+tone*(red-8); img.data[i+1]=10+tone*(green-10);
            img.data[i+2]=15+tone*(blueCh-15); img.data[i+3]=255;
        }
        ctx.putImageData(img,0,0);
        if(pitch) {
            ctx.beginPath(); ctx.strokeStyle='#c2d0e257'; ctx.lineWidth=.85;
            for(let x=w/2+pitch/2-Math.ceil(w/2/pitch+1)*pitch;x<w;x+=pitch){ctx.moveTo(x,0);ctx.lineTo(x,h);}
            for(let y=h/2+pitch/2-Math.ceil(h/2/pitch+1)*pitch;y<h;y+=pitch){ctx.moveTo(0,y);ctx.lineTo(w,y);}
            ctx.stroke();
            ctx.beginPath(); ctx.strokeStyle='#ffae73';ctx.setLineDash([2,3]);ctx.arc(w/2,h/2,radius,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
        }
    },[radius,red,green,blueCh,separation,pitch]);
    return <canvas className="op-pattern" width="260" height="192" ref={ref} aria-label={alt} role="img"/>;
}

function Airy() {
    const [diam,setDiam]=useState(5);
    const nm=550, limit=rayleighRad(nm,diam)*1e6;
    const profile=(microRad:number)=>airyIntensity(Math.PI*diam*1e-3*Math.sin(microRad*1e-6)/(nm*1e-9));
    return <><div className="op-split">
        <figure><Pattern radius={limit/500*130} color={[204,235,195]} alt="Máximo central y anillos de difracción"/></figure>
        <figure><CurvePlot min={-500} max={500} yMax={1} xTicks={[-500,0,500]} yTicks={[0,.5,1]} xTitle="Ángulo θ (µrad)" yTitle="Intensidad relativa I/I₀" curves={[{fn:profile,color:ink}]}/>
        </figure></div>
        <div className="op-controls"><Slider name="Diámetro de la abertura" value={diam} display={fixed(diam,1)+' mm'} min={2} max={8} step={.1} set={setDiam}/></div>
        <div className="op-readouts"><Metric name="Primer mínimo" value={fixed(limit,1)+' µrad'}/><Metric name="Luz monocromática" value="550 nm"/></div></>;
}

function Rayleigh() {
    const [sep,setSep]=useState(1);
    const a=(x:number)=>airyIntensity((x+sep/2)*FIRST_AIRY_ZERO);
    const b=(x:number)=>airyIntensity((x-sep/2)*FIRST_AIRY_ZERO);
    const sum=(x:number)=>a(x)+b(x);
    return <><div className="op-split"><figure><Pattern radius={48} separation={sep} color={[217,224,255]} alt="Patrones superpuestos de dos fuentes incoherentes"/></figure>
        <figure><CurvePlot min={-2.7} max={2.7} yMax={2} xTicks={[-2,-1,0,1,2]} yTicks={[0,1,2]} xTitle="Ángulo θ / θmín" yTitle="Intensidad I/I₀" curves={[{fn:a,color:graphite,dash:"8 4"},{fn:b,color:silver,dash:"2 3"},{fn:sum,color:ink}]}/>
        </figure></div>
        <div className="op-controls"><Slider name="Separación angular" value={sep} display={fixed(sep)+' × θmín'} min={0} max={2.6} step={.01} set={setSep}/></div>
        <div className="op-readouts"><Metric name="Respecto a Rayleigh" value={sep<.95?'Por debajo':sep>1.05?'Por encima':'En torno al criterio'}/><Metric name="Separación · 550 nm y Ø 5 mm" value={fixed(sep*rayleighRad(550,5)*1e6,1)+' µrad'}/></div></>;
}

function Canon() {
    const [n,setN]=useState(8), [nm,setNm]=useState(550);
    const diameter=airyDiameterUm(nm,n);
    return <><div className="op-split"><figure><Pattern pitch={24} radius={diameter/6*12} color={spectralRGB(nm)} alt="Disco de Airy y cuadrícula de píxeles de seis micrómetros"/></figure>
        <figure><DiameterGraph wavelength={nm} aperture={n}/></figure></div>
        <div className="op-controls"><Slider name="Apertura" value={n} display={'f/'+format(n,1)} min={1.8} max={22} step={.1} set={setN}/>
            <Slider name="Longitud de onda" value={nm} display={nm+' nm'} min={400} max={700} set={setNm}/></div>
        <div className="op-readouts"><Metric name="Diámetro de Airy" value={fixed(diameter)+' µm'}/><Metric name="Diámetro / paso de píxel" value={fixed(diameter/6)+' ×'}/></div></>;
}

const demonstrations:Record<string,()=>React.JSX.Element>={'refraction':Refraction,'2.1':Light,'2.2':Lens,'2.3':Exposure,'3.1':Airy,'3.2':Rayleigh,'3.3':Canon};
export default function Optica({id}:{id:string}) {
    const Demo=demonstrations[id];
    return Demo?<section className="op-lab" aria-label="Simulación óptica"><Demo/></section>:null;
}
