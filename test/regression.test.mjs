import test from 'node:test';import assert from 'node:assert/strict';import * as m from '../src/index.mjs';
test('sparse payload rejected instead of silently serialized as null',()=>assert.throws(()=>m.enqueue(m.createOutbox(),'a',Array(1))));
test('payload key order is idempotent',()=>{const a=m.enqueue(m.createOutbox(),'a',{b:2,a:1});assert.deepEqual(m.enqueue(a,'a',{a:1,b:2}),a)});
test('negative zero is normalized to JSON representation',()=>{const a=m.enqueue(m.createOutbox(),'a',{n:-0});assert.deepEqual(m.restore(JSON.stringify(a)),a)});
test('batch mutation cannot mutate original snapshot',()=>{const a=m.enqueue(m.createOutbox(),'a',{x:1});m.nextBatch(a)[0].payload.x=7;assert.equal(a.pending[0].payload.x,1)});
test('acknowledgement survives JSON restoration',()=>{const a=m.restore(JSON.stringify(m.acknowledge(m.enqueue(m.createOutbox(),'a',{}),'a')));assert.throws(()=>m.enqueue(a,'a',{}));assert.deepEqual(m.acknowledge(a,'a'),a)});
