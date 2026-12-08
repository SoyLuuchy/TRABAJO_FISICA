import assert from 'node:assert/strict'
import test from 'node:test'
import {bayerFrames, collectPhotons, conversion, expectedElectrons, filterChannel, photonEnergyEV, siliconLimitNm, SILICON_GAP_EV} from './sensorPhysics.ts'

test('El umbral del silicio separa los fotones de 1106 y 1108 nm', () => {
    assert.ok(Math.abs(siliconLimitNm - 1107) < 0.1)
    assert.ok(photonEnergyEV(1106) > SILICON_GAP_EV)
    assert.ok(photonEnergyEV(1108) < SILICON_GAP_EV)
    assert.ok(Math.abs(photonEnergyEV(500) - 2.47968) < 0.00001)
})

test('La colección binomial diferencia la esperanza y los sucesos', () => {
    assert.equal(expectedElectrons(13, 0.5), 6.5)
    const draws = [0.2, 0.8, 0.3]
    assert.deepEqual(collectPhotons(3, 0.7, () => draws.shift()!), [true, false, true])
})

test('Conversión de carga y recorte del ADC ideal', () => {
    const a = conversion(5000, 10e-15, 0.2, 8)
    assert.ok(Math.abs(a.voltage - 0.08010883) < 1e-8)
    assert.equal(a.levels, 256)
    assert.equal(a.code, 102)
    assert.equal(conversion(1e6, 10e-15, 0.2, 8).code, 255)
    assert.equal(conversion(0, 10e-15, 0.2, 8).code, 0)
})

test('RGGB conserva el canal captado y reconstruye una imagen constante, bordes incluidos', () => {
    const input = new Uint8ClampedArray(6 * 4 * 4)
    const counts = [0, 0, 0]
    for (let i = 0; i < 24; i++) {
        input.set([13, 111, 201, 255], i * 4)
        counts[filterChannel(i % 6, Math.floor(i / 6))]++
    }
    assert.deepEqual(counts, [6, 12, 6])
    const {mosaic, rgb} = bayerFrames(input, 6, 4)
    assert.deepEqual(rgb, input)
    assert.deepEqual([...mosaic.slice(0, 8)], [13, 0, 0, 255, 0, 111, 0, 255])
})

test('Un rojo entre dos muestras interpola su media en luz lineal', () => {
    const input = new Uint8ClampedArray(4 * 4 * 4)
    input[8] = 255
    const {rgb} = bayerFrames(input, 4, 4)
    assert.equal(rgb[4], 188)
})
