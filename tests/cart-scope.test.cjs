const test = require('node:test');
const assert = require('node:assert/strict');
const { itemsForStore, removeStoreItems } = require('../lib/cart-scope.ts');
const items = [{id:'tee',storeId:'apparel',price:29},{id:'lamp',storeId:'home',price:64}];
test('each cart count and total only include that store',()=>{
 assert.deepEqual(itemsForStore(items,'home').map(i=>i.id),['lamp']);
 assert.equal(itemsForStore(items,'home').reduce((n,i)=>n+i.price,0),64);
 assert.deepEqual(itemsForStore(items,'unknown'),[]);
});
test('completing or clearing one cart retains the other cart',()=>{
 const remaining=removeStoreItems(items,'home');
 assert.deepEqual(remaining,[items[0]]);
 assert.equal(items.length,2);
});
