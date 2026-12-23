import { useEffect, useMemo, useRef, useState } from "react";
import { gainModel, isoInput, noiseFrame } from "./noisePhysics";
import { airyDiameterUm } from "./optics";
import { DiameterGraph } from "./Optica";
import fastPhoto from "./15-11-25-2.jpg";
import slowPhoto from "./15-11-25-1.jpg";
import "./ruido.css";

const format = (n: number, precision = 0) => n.toLocaleString("es-ES", { maximumFractionDigits: precision });
const apertures = [1.8, 2, 2.8, 4, 5.6, 8, 11, 16, 22];
const apertureName = (n: number) => "f/" + format(n, 1);
const samplesWide = 128;
const samplesHigh = 72;

function Metric({ label, value }: { label: string; value: string }) {
    return <div><small>{label}</small><strong>{value}</strong></div>;
}

function Poisson() {
    const [exponent, setExponent] = useState(2);
    const [realization, setRealization] = useState(0);
    const mean = Math.round(10 ** exponent);
    const result = useMemo(() => noiseFrame(mean, samplesWide * samplesHigh), [mean, realization]);
    const canvas = useRef<HTMLCanvasElement>(null);
    useEffect(() => {
        const ctx = canvas.current?.getContext("2d");
        if (!ctx) return;
        const image = ctx.createImageData(samplesWide, samplesHigh);
        result.pixels.forEach((value, i) => {
            const brightness = 128 * value / result.measured;
            image.data.set([brightness, brightness, brightness, 255], i * 4);
        });
        ctx.putImageData(image, 0, 0);
    }, [result]);
    const maxCount = Math.max(...result.bins);
    const barWidth = 250 / result.bins.length;
    return <div className="rn-module">
        <div className="rn-pair">
            <figure><canvas className="rn-noise" width={samplesWide} height={samplesHigh} ref={canvas} aria-label="Muestra de ruido fotónico con brillo medio constante" /></figure>
            <figure>
                <svg viewBox="0 0 310 160" role="img" aria-label="Recuento de píxeles por intervalo de electrones">
                    {[0, 0.5, 1].map(f => <g key={f}><path d={`M42 ${122 - 98 * f}h250`} className="rn-guide"/><text x="38" y={126 - 98 * f} textAnchor="end">{format(maxCount * f)}</text></g>)}
                    {result.bins.map((n, i) => <rect key={i} x={42 + i * barWidth} y={122 - n / maxCount * 98} width={Math.max(1, barWidth - 0.8)} height={n / maxCount * 98} fill="var(--rn-blue)"/>)}
                    <text x="42" y="139">{result.min}</text><text x="292" y="139" textAnchor="end">{result.min + result.bins.length * result.step - 1}</text>
                    <text x="164" y="154" textAnchor="middle">Electrones por píxel</text><text x="42" y="14">Píxeles</text>
                </svg>
            </figure>
        </div>
        <label className="rn-range">Electrones medios por píxel <b>{format(mean)} e⁻</b><input type="range" min="1" max="4" step="0.01" value={exponent} onChange={e => setExponent(+e.target.value)}/></label>
        <div className="rn-buttons"><button onClick={() => setExponent(2)}>100 e⁻</button><button onClick={() => setExponent(4)}>10 000 e⁻</button><button onClick={() => setRealization(n => n + 1)}>Nueva muestra</button></div>
        <div className="rn-readouts"><Metric label="Desviación teórica" value={format(Math.sqrt(mean), 2) + " e⁻"}/><Metric label="Señal / ruido" value={format(Math.sqrt(mean), 2)}/><Metric label="Ruido relativo" value={format(100 / Math.sqrt(mean), 2) + " %"}/></div>
    </div>;
}

function ISO() {
    const [power, setPower] = useState(1);
    const iso = 100 * 2 ** power;
    const m = gainModel(iso);
    const x = (mv: number) => 44 + 420 * mv / 340;
    const traces = [
        { name: "Entrada", mv: m.inputMV, color: "#4e4e4e", y: 58 },
        { name: "Tras la ganancia", mv: m.outputMV, color: "#525252", y: 112 }
    ];
    return <div className="rn-module">
        <div className="rn-prompt">Iluminación fija · 800 fotones/píxel de media · η = 50 %</div>
        <svg viewBox="0 0 480 156" role="img" aria-label="Tensiones de entrada y salida frente al límite del convertidor">
            {traces.map(t => <g key={t.name}><text x="44" y={t.y - 15}>{t.name} · {format(t.mv)} mV</text><path d={`M44 ${t.y} H464`} className="rn-guide"/><path d={`M44 ${t.y} H${x(t.mv)}`} stroke={t.color} strokeWidth="7"/><circle cx={x(t.mv)} cy={t.y} r="5" fill={t.color}/></g>)}
            <path d={`M${x(250)} 25v102`} stroke="#464646" strokeDasharray="4 4"/><text x={x(250)} y="16" textAnchor="middle">Límite ADC · 250 mV</text>
            {[0, 100, 200, 300].map(n => <text key={n} x={x(n)} y="147" textAnchor="middle">{n} mV</text>)}
        </svg>
        <label className="rn-range">Sensibilidad ISO <b>{iso} · ganancia ×{m.gain}</b><input type="range" min="0" max="3" value={power} onChange={e => setPower(+e.target.value)}/></label>
        <div className="rn-readouts"><Metric label="Ruido fotónico (σ salida)" value={format(m.shotMV, 1) + " mV"}/><Metric label="Ruido de lectura (σ salida)" value={format(m.readMV, 1) + " mV"}/><Metric label="Código ADC (12 bits)" value={m.code + (m.clipped ? " · saturado" : "")}/></div>
        <small>Modelo lineal · conversión de 0,1 mV/e⁻ · ruido de lectura previo a la ganancia de {isoInput.readNoise} e⁻ RMS.</small>
    </div>;
}

function Saturation() {
    const [electrons,setElectrons]=useState(18000);
    const capacity=60000,readNoise=3,recorded=Math.min(electrons,capacity),range=Math.log2(capacity/readNoise);
    return <div className="rn-module">
        <div className="rn-prompt">Ejemplo hipotético · no corresponde a la cámara</div>
        <svg viewBox="0 0 520 190" role="img" aria-label="Carga recogida por el sensor hasta el nivel de saturación">
            <path d="M52 22V146H495" fill="none" stroke="#555"/>
            <path d="M52 140L470 38" fill="none" stroke="#333" strokeWidth="2"/>
            <path d="M52 140L470 38" fill="none" stroke="#333" strokeDasharray="4 5"/>
            <path d="M470 25V150" stroke="#777" strokeDasharray="5 5"/>
            <path d={`M52 140L${52+418*Math.min(electrons/capacity,1)} ${140-102*Math.min(electrons/capacity,1)}${electrons>capacity?'H495':''}`} stroke="#111" strokeWidth="5"/>
            <text x="470" y="18" textAnchor="middle">60 000 e⁻ · saturación</text>
            <text x="276" y="180" textAnchor="middle">Fotones recibidos</text><text x="12" y="30">Electrones</text>
        </svg>
        <label className="rn-range">Fotones recibidos <b>{electrons.toLocaleString('es-ES')} · recogidos {recorded.toLocaleString('es-ES')} e⁻</b><input type="range" min="0" max="80000" step="500" value={electrons} onChange={e=>setElectrons(+e.target.value)}/></label>
        <div className="rn-readouts"><Metric label="Capacidad hipotética" value="60 000 e⁻"/><Metric label="Ruido de lectura" value="3 e⁻ RMS"/><Metric label="Rango dinámico del ejemplo" value={format(range,1)+" pasos"}/></div>
    </div>;
}

function Experiment() {
    const [zoom, setZoom] = useState(false);
    const [cx, setX] = useState(50);
    const [cy, setY] = useState(50);
    const records = [
        { image: fastPhoto, time: "f/4 · 1/100 s", alt: "Primera fotografía experimental", key: "fast" },
        { image: slowPhoto, time: "f/16 · 1/15 s", alt: "Segunda fotografía experimental", key: "slow" },
    ];

    return <div className="rn-module rn-experiment">
        <div className="results"><section><h3>Diámetro de Airy a 550 nm</h3>
{[4,16].map(n=><div key={n}>f/{n}<b>{format(airyDiameterUm(550,n),2)} µm · {format(airyDiameterUm(550,n)/6,2)} px</b></div>)}
<p>De f/4 a f/16, el diámetro aumenta un 300 %.</p></section>
<section><h3>Contraste en los JPEG</h3>
{[[4,132.2864,8.3472],[16,122.2032,7.9424]].map(([n,l,d])=><div key={n}>f/{n} <small>Máx. {format(l,2)} mín. {format(d,2)}</small><b>{format(100*(l-d)/(l+d),2)} %</b></div>)}
<p>El contraste de la «Ó» baja 0,33 puntos porcentuales.</p></section></div>
<div className="rn-pair">{records.map(photo => <figure key={photo.key}>
            <div className="rn-photo" role="img" aria-label={photo.alt} style={{ backgroundImage: `url("${photo.image}")`, backgroundSize: zoom ? "200%" : "contain", backgroundPosition: zoom ? `${cx}% ${cy}%` : "center" }}>
                <span>{photo.time}</span>
            </div>
        </figure>)}</div>
        <div className="rn-zoom"><button aria-pressed={zoom} onClick={() => setZoom(v => !v)}>{zoom ? "Ver encuadre completo" : "Ampliar ambas ×2"}</button>{zoom && <>
            <label>X <input aria-label="Posición horizontal compartida" type="range" value={cx} onChange={e => setX(+e.target.value)}/></label>
            <label>Y <input aria-label="Posición vertical compartida" type="range" value={cy} onChange={e => setY(+e.target.value)}/></label>
        </>}</div>
            </div>;
}

export default function Ruido({ id }: { id: string }) {
    if (id === "6.1") return <Poisson/>;
    if (id === "6.2") return <ISO/>;
    if (id === "6.5") return <Saturation/>;
    return <Experiment/>;
}
