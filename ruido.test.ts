import assert from "node:assert/strict";
import test from "node:test";
import { gainModel, noiseFrame, poissonSampler } from "./noisePhysics";

function seeded(seed: number) {
    let value = seed;
    return () => {
        value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
        return value / 2 ** 32;
    };
}
test("Poisson: soporte entero, esperanza y varianza para medias débiles e intensas", () => {
    for (const mean of [1, 10, 100, 10000]) {
        const sample = poissonSampler(mean, seeded(45));
        const n = 40000;
        let total = 0;
        let squares = 0;
        for (let i = 0; i < n; i++) {
            const value = sample();
            assert.ok(Number.isInteger(value) && value >= 0);
            total += value;
            squares += (value - mean) ** 2;
        }
        assert.ok(Math.abs(total / n - mean) < 5 * Math.sqrt(mean / n));
        assert.ok(Math.abs(squares / n / mean - 1) < 0.04);
    }
});
test("El histograma cuenta todos los píxeles y el brillo normalizado permanece constante", () => {
    for (const mean of [100, 10000]) {
        const frame = noiseFrame(mean, 2048, seeded(9));
        assert.equal(frame.bins.reduce((sum, n) => sum + n, 0), 2048);
        const displayAverage = frame.pixels.reduce((sum, n) => sum + 128 * n / frame.measured, 0) / 2048;
        assert.ok(Math.abs(displayAverage - 128) < 1e-8);
    }
});
test("ISO conserva la entrada, amplifica el ruido previo y recorta la salida digital", () => {
    const low = gainModel(100);
    const high = gainModel(800);
    assert.equal(high.inputMV, low.inputMV);
    assert.equal(high.electrons, 400);
    assert.equal(high.outputMV, 320);
    assert.equal(high.shotMV, 8 * low.shotMV);
    assert.equal(high.readMV, 8 * low.readMV);
    assert.equal(low.clipped, false);
    assert.equal(high.clipped, true);
    assert.equal(high.code, 4095);
});
