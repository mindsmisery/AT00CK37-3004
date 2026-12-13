/**
 * Unit tests for collections/frequencyCollectionUtils.js (frequency).
 * Requirement for application's counting items per category.
 */
import { expect } from 'chai';
import { frequency } from '../src/collections/frequencyCollectionUtils.js';

describe('frequency', () => {
  describe('normal use', () => {
    it('returns an empty object for an empty array', () => {
      expect(frequency([])).to.deep.equal({});
    });

    it('counts 1 for each distinct item', () => {
      expect(frequency(['a', 'b', 'c'])).to.deep.equal({ a: 1, b: 1, c: 1 });
    });

    it('creates one key per distinct item', () => {
      expect(Object.keys(frequency(['a', 'b', 'a'])).sort()).to.deep.equal(['a', 'b']);
    });

    it('turns numbers into string keys', () => {
      expect(Object.keys(frequency([1, 2]))).to.deep.equal(['1', '2']);
    });

    it('treats 1 and "1" as the same key (JS object limitation)', () => {
      expect(Object.keys(frequency([1, '1']))).to.deep.equal(['1']);
    });

    it('uses the key "NaN" for NaN', () => {
      expect(Object.keys(frequency([NaN]))).to.deep.equal(['NaN']);
    });

    it('accepts an item called "constructor"', () => {
      expect(Object.keys(frequency(['constructor']))).to.deep.equal(['constructor']);
    });

    it('does not modify the input array', () => {
      const input = Object.freeze(['a', 'a']);
      frequency(input);
    });
  });
});