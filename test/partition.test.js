/**
 * Unit tests for collections/groupCollectionUtils.js (partition).
 * Requirement for application's partitioning items based on a predicate.
 */
import { expect } from 'chai';
import { partition } from '../src/collections/groupCollectionUtils.js';

describe('partition', () => {
  describe('normal use', () => {
    it('returns two empty lists for an empty array', () => {
      expect(partition([], () => true)).to.deep.equal([[], []]);
    });

    it('returns a pair of arrays', () => {
      const result = partition([1, 2], () => true);
      expect(result).to.have.length(2);
      expect(result[0]).to.be.an('array');
      expect(result[1]).to.be.an('array');
    });

    it('puts everything in the first list when every item passes', () => {
      expect(partition([1, 2, 3], () => true)).to.deep.equal([[1, 2, 3], []]);
    });

    it('calls the predicate once per item, in order', () => {
      const seen = [];
      partition([3, 1, 2], (n) => { seen.push(n); return n > 1; });
      expect(seen).to.deep.equal([3, 1, 2]);
    });

    it('does not modify the input array', () => {
      const input = Object.freeze([1, 2, 3]);
      partition(input, (n) => n > 1);
    });

    it('does not lose items overall', () => {
      const [pass, fail] = partition([1, 2, 3, 4], (n) => n % 2 === 0);
      expect(pass.length + fail.length).to.equal(4);
    });

    it('throws a TypeError when the predicate is not a function', () => {
      expect(() => partition([1], 'nope')).to.throw(TypeError);
    });
  });
});