import test from 'node:test';import assert from 'node:assert/strict';
import {createOutbox,enqueue,acknowledge,nextBatch,restore} from '../src/index.mjs';
test('idempotent enqueue with reordered keys',()=>{const s=enqueue(createOutbox(),'x',{b:2,a:1});assert.equal(enqueue(s,'x',{a:1,b:2}).pending.length,1)});
test('conflicting duplicate rejected',()=>assert.throws(()=>enqueue(enqueue(createOutbox(),'x',{a:1}),'x',{a:2})));
test('restore pending order',()=>{let s=enqueue(createOutbox(),'x',1);s=enqueue(s,'y',2);assert.equal(nextBatch(restore(JSON.stringify(s)),1)[0].id,'x')});
test('ack and replay protection',()=>{const s=acknowledge(enqueue(createOutbox(),'x',1),'x');assert.deepEqual(acknowledge(s,'x'),s);assert.throws(()=>enqueue(s,'x',1))});
test('returned payload cannot mutate queue',()=>{const s=enqueue(createOutbox(),'x',{a:1});nextBatch(s)[0].payload.a=3;assert.equal(s.pending[0].payload.a,1)});
test('reject malformed payload and ack',()=>{assert.throws(()=>enqueue(createOutbox(),'x',undefined));assert.throws(()=>acknowledge(createOutbox(),'x'));assert.throws(()=>restore('{"version":1,"pending":[],"acked":["x","x"]}'))});
