import test from 'node:test';
import assert from 'node:assert/strict';
import {createOutbox,enqueue,acknowledge,restore,mergePending,acknowledgeBatch} from '../src/index.mjs';
test('merge keeps operations from both writers',()=>{
 const base=enqueue(createOutbox(),'base',{x:1});
 const a=enqueue(base,'a',{x:2}),b=enqueue(base,'b',{x:3});
 const m=mergePending(a,b);
 assert.deepEqual(m.pending.map(x=>x.id),['base','a','b']);
 assert.equal(a.pending.length,2);assert.equal(b.pending.length,2);
});
test('merge rejects conflicting payload',()=>{
 const s=createOutbox();
 assert.throws(()=>mergePending(enqueue(s,'a',{x:1}),enqueue(s,'a',{x:2})),/different payload/);
});
test('merge refuses divergent acknowledgement history',()=>{
 const s=enqueue(createOutbox(),'a',{x:1});
 assert.throws(()=>mergePending(s,acknowledge(s,'a')),/divergent/);
});
test('batch preserves nonconfirmed operations',()=>{
 let s=createOutbox();for(const id of ['a','b','c'])s=enqueue(s,id,{id});
 const x=acknowledgeBatch(s,['c','a']);
 assert.deepEqual(x.pending.map(x=>x.id),['b']);assert.deepEqual(x.acked,['c','a']);
 assert.deepEqual(acknowledgeBatch(restore(JSON.stringify(x)),['a','c']),x);
 assert.equal(s.pending.length,3);
});
test('batch fails atomically on unknown acknowledgement',()=>{
 const s=enqueue(createOutbox(),'a',{x:1});
 assert.throws(()=>acknowledgeBatch(s,['a','missing']),/unknown/);
 assert.equal(s.pending.length,1);assert.equal(s.acked.length,0);
});
test('malformed batches rejected',()=>{
 for(const v of [null,Array(1),['a','a'],[null],Array.from({length:1001},(_,i)=>String(i))])
   assert.throws(()=>acknowledgeBatch(createOutbox(),v),TypeError);
});