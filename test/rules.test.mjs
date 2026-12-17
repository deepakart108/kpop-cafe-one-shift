import {test} from 'node:test';
import assert from 'node:assert/strict';
import {shifts,moves,settle,opening} from '../docs/rules.mjs';
const expected={rush:{seats:[32,4,106000,191000],offer:[24,22,46000,146000]},quiet:{seats:[16,0,18000,103000],offer:[24,2,34000,134000]}};
for(const [k,s] of Object.entries(shifts))for(const [m,move] of Object.entries(moves))test(k+' '+m,()=>{
 const x=settle(s,move);
 assert.deepEqual([x.served,x.missed,x.profit,x.end],expected[k][m]);
 assert.equal(x.served+x.missed,x.demand);
 assert.equal(x.end,opening+x.sales-x.supply-x.overhead-x.spent);
 assert.ok(x.discounted<=x.served);
});
test('the preferred move reverses across shifts',()=>{
 assert.ok(settle(shifts.rush,moves.seats).end>settle(shifts.rush,moves.offer).end);
 assert.ok(settle(shifts.quiet,moves.offer).end>settle(shifts.quiet,moves.seats).end);
});
