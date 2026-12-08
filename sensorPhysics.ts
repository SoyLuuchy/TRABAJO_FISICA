// SI defining constants. Silicon band gap is an approximate room-temperature value.
export const ELEMENTARY_CHARGE = 1.602176634e-19
export const PLANCK = 6.62607015e-34
export const LIGHT_SPEED = 299792458
export const SILICON_GAP_EV = 1.12

export function photonEnergyEV(wavelengthNm: number) {
    return PLANCK * LIGHT_SPEED / (wavelengthNm * 1e-9 * ELEMENTARY_CHARGE)
}

export const siliconLimitNm = PLANCK * LIGHT_SPEED / (ELEMENTARY_CHARGE * SILICON_GAP_EV) * 1e9

export function expectedElectrons(photons: number, efficiency: number) {
    return photons * efficiency
}

export function collectPhotons(photons: number, efficiency: number, random = Math.random) {
    return Array.from({length: photons}, () => random() < efficiency)
}

export function conversion(electrons: number, capacitanceF: number, fullScaleV: number, bits: number) {
    const charge = electrons * ELEMENTARY_CHARGE
    const voltage = charge / capacitanceF
    const levels = 2 ** bits
    const code = Math.min(levels - 1, Math.max(0, Math.floor(voltage / fullScaleV * levels)))
    return {charge, voltage, levels, code}
}

// RGGB repeats every two columns and rows: 0 = red, 1 = green, 2 = blue.
export function filterChannel(x: number, y: number) {
    return (x % 2) + (y % 2)
}

function linear(value: number) {
    const s = value / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

function display(value: number) {
    return Math.round(255 * (value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055))
}

export function bayerFrames(original: Uint8ClampedArray, width: number, height: number) {
    const raw = new Float64Array(width * height)
    const mosaic = new Uint8ClampedArray(original.length)
    const rgb = new Uint8ClampedArray(original.length)
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = y * width + x
            const c = filterChannel(x, y)
            raw[i] = linear(original[i * 4 + c])
            mosaic[i * 4 + c] = original[i * 4 + c]
            mosaic[i * 4 + 3] = 255
        }
    }
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = y * width + x
            const channel = filterChannel(x, y)
            for (let c = 0; c < 3; c++) {
                if (channel === c) {
                    rgb[i * 4 + c] = original[i * 4 + c]
                    continue
                }
                // Every available neighbor of the requested color in the 3×3
                // window belongs to the same axial or diagonal interpolation stencil.
                let sum = 0
                let count = 0
                for (let ny = Math.max(0, y - 1); ny <= Math.min(height - 1, y + 1); ny++) {
                    for (let nx = Math.max(0, x - 1); nx <= Math.min(width - 1, x + 1); nx++) {
                        if (filterChannel(nx, ny) !== c) continue
                        sum += raw[ny * width + nx]
                        count++
                    }
                }
                rgb[i * 4 + c] = count ? display(sum / count) : 0
            }
            rgb[i * 4 + 3] = 255
        }
    }
    return {mosaic, rgb}
}
