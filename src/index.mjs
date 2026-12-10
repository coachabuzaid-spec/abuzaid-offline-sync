const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9._:-]{1,128}$/.test(x);
function canonical(v){if(v===null||typeof v==='string'||typeof v==='boolean')return v;if(typeof v==='number'&&Number.isFinite(v))return Object.is(v,-0)?0:v;if(Array.isArray(v))return Array.from(v,canonical);if(v&&Object.getPrototypeOf(v)===Object.prototype)return Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])]));throw new TypeError('payload must be JSON-compatible')}
export function createOutbox(){return {version:1,pending:[],acked:[]}}
function check(s){if(!s||s.version!==1||!Array.isArray(s.pending)||!Array.isArray(s.acked))throw new TypeError('invalid outbox');const ids=new Set();for(const id of s.acked){if(!validId(id)||ids.has(id))throw new TypeError('invalid ack');ids.add(id)}for(const op of s.pending){if(!op||!validId(op.id)||ids.has(op.id))throw new TypeError('invalid pending');canonical(op.payload);ids.add(op.id)}return s}
export function restore(json){return check(JSON.parse(json))}
export function enqueue(s,id,payload){check(s);if(!validId(id))throw new TypeError('invalid operation ID');const value=canonical(payload);if(s.acked.includes(id))throw new Error('operation ID already acknowledged');const old=s.pending.find(x=>x.id===id);if(old){if(JSON.stringify(canonical(old.payload))!==JSON.stringify(value))throw new Error('operation ID reused with different payload');return structuredClone(s)}return {version:1,pending:[...structuredClone(s.pending),{id,payload:value}],acked:[...s.acked]}}
export function acknowledge(s,id){check(s);if(s.acked.includes(id))return structuredClone(s);if(!s.pending.some(x=>x.id===id))throw new Error('unknown operation');return {version:1,pending:s.pending.filter(x=>x.id!==id).map(x=>structuredClone(x)),acked:[...s.acked,id]}}
export function nextBatch(s,limit=10){check(s);if(!Number.isSafeInteger(limit)||limit<1)throw new RangeError('invalid batch limit');return structuredClone(s.pending.slice(0,limit))}

// Reconcile concurrent enqueues only when acknowledgement histories agree.
// Divergent acknowledgements require authoritative server reconciliation.
export function mergePending(left,right){
  check(left);check(right);
  if(JSON.stringify(left.acked)!==JSON.stringify(right.acked))
    throw new Error('divergent acknowledgement history');
  let result=structuredClone(left);
  for(const op of right.pending)result=enqueue(result,op.id,op.payload);
  return result;
}
// Atomic in-memory batch acknowledgement; caller persists the returned snapshot atomically.
export function acknowledgeBatch(s,ids){
  check(s);
  if(!Array.isArray(ids)||ids.length>1000||Array.from(ids).some(id=>!validId(id))||new Set(ids).size!==ids.length)
    throw new TypeError('invalid acknowledgement batch');
  const known=new Set([...s.pending.map(op=>op.id),...s.acked]);
  if(ids.some(id=>!known.has(id)))throw new Error('unknown operation');
  const done=new Set(ids);
  return {version:1,pending:s.pending.filter(op=>!done.has(op.id)).map(op=>structuredClone(op)),acked:[...s.acked,...ids.filter(id=>!s.acked.includes(id))]};
}