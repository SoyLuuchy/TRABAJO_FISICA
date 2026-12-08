// Logarithms avoid overflow when evaluating the Poisson probability mass.
const logFactorials = [0];
function logFactorial(k: number) {
    if (k > 15000) return (k + 0.5) * Math.log(k) - k + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * k);
    while (logFactorials.length <= k) {
        const n = logFactorials.length;
        logFactorials.push(logFactorials[n - 1] + Math.log(n));
    }
    return logFactorials[k];
}

export function poissonSampler(mean: number, random = Math.random): () => number {
    if (!Number.isFinite(mean) || mean < 0 || mean > 10000) throw new RangeError("Media fuera del intervalo del simulador");
    if (mean === 0) return () => 0;
    if (mean < 10) {
        const limit = Math.exp(-mean);
        return () => {
            let product = 1;
            let k = 0;
            do {
                product *= random();
                k++;
            } while (product > limit);
            return k - 1;
        };
    }
    // Hörmann's transformed rejection algorithm (PTRS).
    const b = 0.931 + 2.53 * Math.sqrt(mean);
    const a = -0.059 + 0.02483 * b;
    const inverseAlpha = 1.1239 + 1.1328 / (b - 3.4);
    const squeeze = 0.9277 - 3.6224 / (b - 2);
    return () => {
        for (;;) {
            const u = random() - 0.5;
            const v = random();
            const us = 0.5 - Math.abs(u);
            if (us === 0) continue;
            const k = Math.floor((2 * a / us + b) * u + mean + 0.43);
            if (us >= 0.07 && v <= squeeze) return k;
            if (k < 0 || (us < 0.013 && v > us)) continue;
            if (Math.log(v * inverseAlpha / (a / (us * us) + b)) <= -mean + k * Math.log(mean) - logFactorial(k)) return k;
        }
    };
}

export function noiseFrame(mean: number, pixelCount: number, random = Math.random) {
    const sample = poissonSampler(mean, random);
    const pixels = Uint32Array.from({ length: pixelCount }, sample);
    const measured = pixels.reduce((sum, n) => sum + n, 0) / pixelCount;
    const min = pixels.reduce((lo, n) => Math.min(lo, n), Infinity);
    const max = pixels.reduce((hi, n) => Math.max(hi, n), 0);
    const step = Math.max(1, Math.ceil((max - min + 1) / 40));
    const bins = Array.from({ length: 1 + Math.floor((max - min) / step) }, () => 0);
    for (const n of pixels) bins[Math.floor((n - min) / step)]++;
    return { pixels, measured, bins, min, max, step };
}

export const isoInput = { photons: 800, efficiency: 0.5, conversion: 0.1, readNoise: 5, adcFullScale: 250 };
export function gainModel(iso: number) {
    const gain = iso / 100;
    const electrons = isoInput.photons * isoInput.efficiency;
    const inputMV = electrons * isoInput.conversion;
    const outputMV = gain * inputMV;
    const shotMV = gain * Math.sqrt(electrons) * isoInput.conversion;
    const readMV = gain * isoInput.readNoise * isoInput.conversion;
    const code = Math.round(4095 * Math.min(outputMV / isoInput.adcFullScale, 1));
    return { gain, electrons, inputMV, outputMV, shotMV, readMV, code, clipped: outputMV >= isoInput.adcFullScale };
}
