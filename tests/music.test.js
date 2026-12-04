import test from 'node:test';
import assert from 'node:assert/strict';
import { chord, stepDuration, makePattern } from '../src/music.js';
test('minor triad and octave wrap stay in key',()=>{assert.deepEqual(chord(0,0,'minor'),[60,63,67]);assert.deepEqual(chord(6,0,'minor'),[70,74,77]);});
test('sixteenth note duration follows tempo',()=>{assert.equal(stepDuration(120),0.125);assert.equal(stepDuration(60),0.25);});
test('patterns have independent editable rows',()=>{const p=makePattern('intro');p[0][0]=false;assert.equal(p[1][0],false);assert.equal(makePattern('intro')[0][0],true);assert.equal(p.length,4);assert.ok(p.every(r=>r.length===16));});
