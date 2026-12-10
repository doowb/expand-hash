// Prototype pollution via __proto__, constructor.prototype, or inherited property keys must be prevented.
'use strict';

require('mocha');
const assert = require('assert');
const expandHash = require('..');

describe('expand-hash', () => {
  it('poc_ghsa_x3wr_v4wx_5qpc', () => {
    // Test 1: "__proto__.polluted" must not pollute Object.prototype
    expandHash({ '__proto__.polluted': 1 });
    assert.strictEqual(({}).polluted, undefined, '__proto__.polluted should not set Object.prototype.polluted');

    // Test 2: "constructor.prototype.polluted2" must not pollute Object.prototype
    expandHash({ 'constructor.prototype.polluted2': 2 });
    assert.strictEqual(({}).polluted2, undefined, 'constructor.prototype.polluted2 should not set Object.prototype.polluted2');

    // Test 3: inherited property key "toString.x" must not write to Object.prototype.toString
    expandHash({ 'toString.x': 3 });
    assert.strictEqual(Object.prototype.toString.x, undefined, 'toString.x should not write a property on Object.prototype.toString');
    assert.strictEqual(({}).toString.x, undefined, 'toString.x should not be reachable via ({}).toString.x');

    // Test 4: bare "__proto__" key must not replace the prototype of the result object
    // (vulnerable code would set the prototype to the value, instead of creating an own property)
    var res = expandHash({ '__proto__': { polluted4: 4 } });
    assert.strictEqual(({}).polluted4, undefined, 'bare __proto__ should not pollute Object.prototype');
    // Also ensure the result is a normal object (not stripped of Object.prototype methods)
    assert.strictEqual(typeof res.toString, 'function', 'result should still have Object.prototype methods');
  });
});
