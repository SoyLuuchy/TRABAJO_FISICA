import {test} from 'node:test';
import assert from 'node:assert/strict';
import {airyDiameterUm, airyIntensity, besselJ1, FIRST_AIRY_ZERO, photon, thinLens, exposure, rayleighRad} from './optics.ts';

function close(actual: number, target: number, tolerance = 1e-8) {
    assert.ok(Math.abs(actual - target) < tolerance, `${actual} ≠ ${target}`);
}

test('Airy sobre la Canon EOS R6 Mark II, λ = 550 nm', () => {
    for (const [aperture, diameter] of [[1.8, 2.42], [4, 5.37], [8, 10.74], [16, 21.47], [22, 29.52]]) {
        close(airyDiameterUm(550, aperture), diameter, 0.005);
    }
});
test('J1, límite central y superposición de intensidades', () => {
    close(besselJ1(1), 0.4400505857449335);
    close(besselJ1(20), 0.06683312417585, 1e-7);
    close(airyIntensity(0), 1);
    close(airyIntensity(FIRST_AIRY_ZERO), 0);
    close(2 * airyIntensity(FIRST_AIRY_ZERO / 2), 0.735, 0.002);
    close(rayleighRad(550, 5), 0.0001342);
});
test('energía y frecuencia para 550 nm', () => {
    const p = photon(550);
    close(p.frequencyHz / 1e12, 545.0772, 0.0001);
    close(p.energyEv, 2.25426, 0.0001);
    close(p.energyJ / 1e-19, 3.61172, 0.0001);
});
test('lente delgada, casos real, virtual y focal', () => {
    assert.deepEqual(thinLens(50, 100), {imageMm: 100, magnification: -1});
    assert.deepEqual(thinLens(50, 25), {imageMm: -50, magnification: 2});
    assert.equal(thinLens(50, 50).imageMm, Infinity);
});
test('doblar el tiempo añade un paso de luz, duplicar N resta dos', () => {
    assert.deepEqual(exposure(4, 1/125), {relative: 1, stops: 0});
    assert.equal(exposure(4, 2/125).stops, 1);
    assert.equal(exposure(8, 1/125).stops, -2);
});
