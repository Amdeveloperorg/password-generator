const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { webcrypto } = require('node:crypto');

const html = fs.readFileSync(path.join(__dirname, '../password-generator.html'), 'utf8');
const core = html.split('// Core password generation')[1].split('// Browser interface')[0];
const context = vm.createContext({ crypto: webcrypto });
vm.runInContext(core, context);
const { generatePassword: generate, randomIndex } = context;
const sets = vm.runInContext('CHARACTER_SETS', context);
const keys = Object.keys(sets);

for (const length of [8, 20, 128]) {
    test('length and category coverage: '+length, () => {
        for (let i = 0; i < 20; i++) {
            const password = generate(length, keys);
            assert.equal(password.length, length);
            assert.ok([...password].every(c => keys.some(k => sets[k].includes(c))));
            assert.ok(keys.every(k => [...password].some(c => sets[k].includes(c))));
        }
    });
}
for (const key of keys) {
    test('single category: '+key, () => {
        assert.ok([...generate(32, [key])].every(c => sets[key].includes(c)));
    });
}
test('exclude similar characters', () => {
    for (let i = 0; i < 20; i++) assert.ok(!/[O0Il1]/.test(generate(128, keys, true)));
});
for (const length of [0, 7, 129, 8.5, NaN]) {
    test('invalid length: '+length, () => assert.throws(() => generate(length, keys)));
}
test('reject missing categories', () => assert.throws(() => generate(20, [])));
test('reject unavailable crypto', () => assert.throws(() => generate(20, keys, false, null)));
test('reject invalid random selection sizes', () => {
    for (const size of [0, 257, 1.5]) assert.throws(() => randomIndex(size));
});
test('reject biased byte before modulo reduction', () => {
    const values = [255, 9];
    const rng = {getRandomValues(bytes) { bytes[0] = values.shift(); return bytes; }};
    assert.equal(randomIndex(10, rng), 9);
    assert.equal(values.length, 0);
});
