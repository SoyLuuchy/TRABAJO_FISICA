import { useEffect, useMemo, useRef, useState } from "react";
import { gainModel, isoInput, noiseFrame } from "./noisePhysics";
import { airyDiameterUm } from "./optics";
import { DiameterGraph } from "./Optica";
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
            <figure><figcaption>Superficie uniforme</figcaption><canvas className="rn-noise" width={samplesWide} height={samplesHigh} ref={canvas} aria-label="Muestra de ruido fotónico con brillo medio constante" /><small>9 216 píxeles · brillo medio constante</small></figure>
            <figure><figcaption>Histograma de la muestra</figcaption>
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
        { name: "Entrada", mv: m.inputMV, color: "#bfa5ff", y: 58 },
        { name: "Tras la ganancia", mv: m.outputMV, color: "#69b9ff", y: 112 }
    ];
    return <div className="rn-module">
        <div className="rn-prompt">Iluminación fija · 800 fotones/píxel de media · η = 50 %</div>
        <svg viewBox="0 0 480 156" role="img" aria-label="Tensiones de entrada y salida frente al límite del convertidor">
            {traces.map(t => <g key={t.name}><text x="44" y={t.y - 15}>{t.name} · {format(t.mv)} mV</text><path d={`M44 ${t.y} H464`} className="rn-guide"/><path d={`M44 ${t.y} H${x(t.mv)}`} stroke={t.color} strokeWidth="7"/><circle cx={x(t.mv)} cy={t.y} r="5" fill={t.color}/></g>)}
            <path d={`M${x(250)} 25v102`} stroke="#ffab70" strokeDasharray="4 4"/><text x={x(250)} y="16" textAnchor="middle">Límite ADC · 250 mV</text>
            {[0, 100, 200, 300].map(n => <text key={n} x={x(n)} y="147" textAnchor="middle">{n} mV</text>)}
        </svg>
        <label className="rn-range">Sensibilidad ISO <b>{iso} · ganancia ×{m.gain}</b><input type="range" min="0" max="3" value={power} onChange={e => setPower(+e.target.value)}/></label>
        <div className="rn-readouts"><Metric label="Ruido fotónico (σ salida)" value={format(m.shotMV, 1) + " mV"}/><Metric label="Ruido de lectura (σ salida)" value={format(m.readMV, 1) + " mV"}/><Metric label="Código ADC (12 bits)" value={m.code + (m.clipped ? " · saturado" : "")}/></div>
        <small>Modelo lineal · conversión de 0,1 mV/e⁻ · ruido de lectura previo a la ganancia de {isoInput.readNoise} e⁻ RMS.</small>
    </div>;
}

interface Plate { url: string; name: string; width: number; height: number }
const photos = new Map<number, Plate>();
const loads = new Map<number, symbol>();
let observation = "";

function Experiment() {
    const [left, setLeft] = useState(4);
    const [right, setRight] = useState(16);
    const [zoom, setZoom] = useState(false);
    const [cx, setX] = useState(50);
    const [cy, setY] = useState(50);
    const [, refresh] = useState(0);
    const [error, setError] = useState("");

    async function addPhoto(file: File, n: number) {
        const ticket = Symbol();
        loads.set(n, ticket);
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.src = url;
        try {
            await img.decode();
            if (loads.get(n) !== ticket) { URL.revokeObjectURL(url); return; }
            const previous = photos.get(n);
            photos.set(n, { url, name: file.name, width: img.naturalWidth, height: img.naturalHeight });
            if (previous) URL.revokeObjectURL(previous.url);
            setError("");
            refresh(v => v + 1);
        } catch {
            URL.revokeObjectURL(url);
            setError("No se pudo abrir la fotografía. Utiliza una copia JPEG, PNG o WebP.");
        }
    }

    return <div className="rn-module rn-experiment">
        <div className="rn-pair">{[left, right].map((n, i) => {
            const photo = photos.get(n);
            const label = i === 0 ? "A" : "B";
            return <figure key={label}>
                <figcaption><label>Toma {label} <select value={n} onChange={e => (i === 0 ? setLeft : setRight)(+e.target.value)}>{apertures.map(a => <option key={a} value={a}>{apertureName(a)}</option>)}</select></label></figcaption>
                <div className="rn-photo" role="img" aria-label={photo?.name ?? "Fotografía pendiente"} style={photo ? { backgroundImage: `url("${photo.url}")`, backgroundSize: zoom ? `${photo.width}px ${photo.height}px` : "contain", backgroundPosition: zoom ? `${cx}% ${cy}%` : "center" } : {}}>
                    {!photo && <span>Fotografía pendiente</span>}
                </div>
                <label className="rn-file">{photo ? "Sustituir fotografía" : "Cargar fotografía"}<input aria-label={"Cargar fotografía " + label} type="file" accept="image/jpeg,image/png,image/webp" onChange={e => { if (e.target.files?.[0]) void addPhoto(e.target.files[0], n); e.target.value = ""; }}/></label>
            </figure>;
        })}</div>
        {error && <small role="alert">{error}</small>}
        <div className="rn-zoom"><button aria-pressed={zoom} onClick={() => setZoom(v => !v)}>{zoom ? "Ver encuadre completo" : "Ampliar ambas al 100 %"}</button>{zoom && <>
            <label>X <input aria-label="Posición horizontal compartida" type="range" value={cx} onChange={e => setX(+e.target.value)}/></label>
            <label>Y <input aria-label="Posición vertical compartida" type="range" value={cy} onChange={e => setY(+e.target.value)}/></label>
        </>}</div>
        <figure><figcaption>Diámetro teórico de Airy · λ = 550 nm</figcaption>
            <DiameterGraph wavelength={550} aperture={left} secondAperture={right}/>
            <small>A · {format(airyDiameterUm(550, left), 2)} µm　 B · {format(airyDiameterUm(550, right), 2)} µm</small>
        </figure>
        <label className="rn-results">Observaciones experimentales<textarea rows={1} defaultValue={observation} placeholder="Pendientes de las fotografías reales" onChange={e => { observation = e.target.value; }}/></label>
    </div>;
}

export default function Ruido({ id }: { id: string }) {
    if (id === "6.1") return <Poisson/>;
    if (id === "6.2") return <ISO/>;
    return <Experiment/>;
}
