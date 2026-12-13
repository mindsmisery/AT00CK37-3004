/**
 * Unit tests for objects/mergeObjectUtils.js (merge).
 * Requirement for application's importing save data and combining it with local data.
 */
import { expect } from 'chai';
import { merge } from '../src/objects/mergeObjectUtils.js';

describe('merge', () => {
  afterEach(() => {
    // Safety net so a failing prototype test cannot leak into other tests
    delete Object.prototype.polluted;
  });

  describe('normal use', () => {
    it('combines objects with different keys', () => {
      expect(merge({ a: 1 }, { b: 2 })).to.deep.equal({ a: 1, b: 2 });
    });

    it('lets the second object win on conflicts', () => {
      expect(merge({ a: 1, b: 1 }, { a: 2 })).to.deep.equal({ a: 2, b: 1 });
    });

    it('works when either object is empty', () => {
      expect(merge({ a: 1 }, {})).to.deep.equal({ a: 1 });
      expect(merge({}, { a: 1 })).to.deep.equal({ a: 1 });
    });

    it('overwrites with 0, false, empty string and null', () => {
      expect(merge({ count: 5, flag: true, name: 'x', v: 1 }, { count: 0, flag: false, name: '', v: null }))
        .to.deep.equal({ count: 0, flag: false, name: '', v: null });
    });

    it('overwrites with undefined (the key stays, with no value)', () => {
      const result = merge({ a: 1 }, { a: undefined });
      expect(Object.keys(result)).to.include('a');
      expect(result.a).to.equal(undefined);
    });

    it('replaces arrays instead of combining them', () => {
      expect(merge({ list: [1] }, { list: [2] })).to.deep.equal({ list: [2] });
    });

    it('returns the first object unchanged when the second is undefined or null', () => {
      expect(merge({ a: 1 }, undefined)).to.deep.equal({ a: 1 });
      expect(merge({ a: 1 }, null)).to.deep.equal({ a: 1 });
    });

    it('does not modify the second object', () => {
      const incoming = { b: 2 };
      merge({ a: 1 }, incoming);
      expect(incoming).to.deep.equal({ b: 2 });
    });
  });
});