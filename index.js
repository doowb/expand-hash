'use strict';

module.exports = function expand(value) {
  if (!isObject(value)) return value;
  const res = Array.isArray(value) ? [] : {};
  for (const key of Object.keys(value)) {
    set(res, key, expand(value[key]));
  }
  return res;
};

function set(obj, prop, val) {
  const segs = split(prop);
  if (segs.indexOf('__proto__') !== -1) return;
  const last = segs.pop();
  while (segs.length) {
    const key = segs.shift();
    obj = (hasOwn(obj, key) && obj[key]) || (obj[key] = {});
  }
  obj[last] = val;
}

function split(str) {
  const segs = str.split('.');
  const keys = [];
  for (let i = 0; i < segs.length; i++) {
    let seg = segs[i];
    while (seg.slice(-1) === '\\') {
      seg = seg.slice(0, -1) + '.' + (segs[++i] || '');
    }
    keys.push(seg);
  }
  return keys;
}

function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function isObject(val) {
  return val !== null && typeof val === 'object';
}
