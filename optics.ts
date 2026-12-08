/** Optical models. Arguments carry their units in their names. */
export const SPEED_OF_LIGHT = 299792458;
export const PLANCK = 6.62607015e-34;
export const ELEMENTARY_CHARGE = 1.602176634e-19;
export const FIRST_AIRY_ZERO = 3.8317059702075125;

export function photon(wavelengthNm: number) {
    const frequencyHz = SPEED_OF_LIGHT / (wavelengthNm * 1e-9);
    const energyJ = PLANCK * frequencyHz;
    return {frequencyHz, energyJ, energyEv: energyJ / ELEMENTARY_CHARGE};
}

/** Piecewise display approximation; a screen cannot reproduce every spectral colour. */
export function spectralRGB(nm: number): [number, number, number] {
    const anchors = [[380, 105, 55, 181], [440, 88, 52, 255], [470, 40, 124, 255],
        [490, 35, 205, 230], [510, 35, 219, 118], [535, 125, 225, 53],
        [570, 245, 229, 44], [590, 255, 178, 39], [630, 255, 71, 37],
        [700, 207, 42, 44], [780, 118, 32, 46]];
    const value = Math.max(380, Math.min(780, nm));
    const i = anchors.findIndex(a => a[0] >= value);
    const left = anchors[Math.max(0, i - 1)];
    const right = anchors[i];
    const t = (value - left[0]) / (right[0] - left[0] || 1);
    const channel = (n: number) => Math.round(left[n] + t * (right[n] - left[n]));
    return [channel(1), channel(2), channel(3)];
}

export function thinLens(focalMm: number, objectMm: number) {
    const imageMm = objectMm === focalMm ? Infinity : focalMm * objectMm / (objectMm - focalMm);
    return {imageMm, magnification: -imageMm / objectMm};
}

export function exposure(fNumber: number, seconds: number) {
    const relative = seconds * 125 * (4 / fNumber) ** 2;
    return {relative, stops: Math.log2(relative)};
}

export function airyDiameterUm(wavelengthNm: number, fNumber: number) {
    return 2.44 * wavelengthNm * fNumber / 1000;
}

/** J1: convergent power series, then Hankel expansion for large arguments. */
export function besselJ1(x: number): number {
    const a = Math.abs(x);
    if (a <= 16) {
        let term = x / 2;
        let sum = term;
        for (let k = 1; k < 60; k++) {
            term *= -x * x / (4 * k * (k + 1));
            sum += term;
            if (Math.abs(term) < 1e-17) break;
        }
        return sum;
    }
    const z = 8 * a;
    const phase = a - 3 * Math.PI / 4;
    const even = 1 + 15 / (2 * z ** 2) - 14175 / (24 * z ** 4);
    const odd = 3 / z - 315 / (6 * z ** 3);
    return Math.sign(x) * Math.sqrt(2 / (Math.PI * a)) * (Math.cos(phase) * even - Math.sin(phase) * odd);
}

export function airyIntensity(x: number) {
    if (x === 0) return 1;
    return (2 * besselJ1(x) / x) ** 2;
}

export function rayleighRad(wavelengthNm: number, diameterMm: number) {
    return 1.22 * wavelengthNm * 1e-9 / (diameterMm * 1e-3);
}
