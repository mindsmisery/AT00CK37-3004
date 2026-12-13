/**
 * Unit tests for math/roundingUtils.js (roundTo).
 * Requirement for application's showing collection progress percentages.
 */
import { expect } from 'chai';
import { roundTo } from '../src/math/roundingUtils.js';

describe('roundTo', () => {
  describe('normal use', () => {
    [
      ['rounds down at two decimals', 1.234, 2, 1.23],
      ['rounds up at two decimals', 1.239, 2, 1.24],
      ['rounds to whole numbers', 99.4, 0, 99],
      ['leaves a whole number unchanged', 5, 2, 5],
      ['handles zero', 0, 2, 0],
      ['rounds negatives', -1.234, 2, -1.23],
      ['half rounds up (0.5)', 0.5, 0, 1],
      ['half rounds up (1.5)', 1.5, 0, 2],
    ].forEach(([label, n, decimals, expected]) =>
      it(label, () => expect(roundTo(n, decimals)).to.equal(expected)));

    it('returns a number', () => {
      expect(roundTo(1.239, 2)).to.be.a('number');
    });
  });

  describe('collection progress cases', () => {
    it('rounds 99.5 up to 100 when whole numbers are displayed', () => {
      expect(roundTo(99.5, 0)).to.equal(100);
    });

    it('keeps 99.5 as 99.5 at one decimal', () => {
      expect(roundTo(99.5, 1)).to.equal(99.5);
    });
  });

  describe('unusual input', () => {
    it('returns NaN for NaN', () => {
      expect(roundTo(NaN, 2)).to.be.NaN;
    });

    it('returns Infinity for Infinity', () => {
      expect(roundTo(Infinity, 2)).to.equal(Infinity);
    });

    it('returns NaN when decimals is missing', () => {
      expect(roundTo(5)).to.be.NaN;
    });

    it('rounds to tens with negative decimals', () => {
      expect(roundTo(1234, -2)).to.be.closeTo(1200, 1e-9);
    });
  });
});