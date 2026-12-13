/**
 * Unit tests for collections/groupCollectionUtils.js (groupBy).
 * Requirement for application's grouping items by a key.
 */
import { expect } from 'chai';
import { groupBy } from '../src/collections/groupCollectionUtils.js';

const items = [
  { id: 1, category: 'furniture', collected: true },
  { id: 2, category: 'food', collected: false },
  { id: 3, category: 'furniture', collected: false },
];

describe('groupBy', () => {
  describe('normal use', () => {
    it('returns an empty object for an empty array', () => {
      expect(groupBy([], 'category')).to.deep.equal({});
    });

    it('creates one key per distinct value', () => {
      expect(Object.keys(groupBy(items, 'category')).sort()).to.deep.equal(['food', 'furniture']);
    });

    it('uses the key "undefined" for items without the key', () => {
      expect(Object.keys(groupBy([{ id: 1 }], 'category'))).to.deep.equal(['undefined']);
    });

    it('throws a TypeError for null items', () => {
      expect(() => groupBy([null], 'category')).to.throw(TypeError);
    });

    it('accepts a category called "constructor"', () => {
      expect(Object.keys(groupBy([{ category: 'constructor' }], 'category')))
        .to.deep.equal(['constructor']);
    });
  });
});