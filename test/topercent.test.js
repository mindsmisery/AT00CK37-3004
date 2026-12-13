/**
 * Unit tests for misc/formatUtils.js (toPercent), combined with
 * math/roundingUtils.js (roundTo) the way progress is displayed.
 * Requirement for application's showing collection progress as a percentage.
 */
import { expect } from 'chai';
import { toPercent } from '../src/misc/formatUtils.js';
import { roundTo } from '../src/math/roundingUtils.js';

describe('toPercent', () => {
  describe('formatting', () => {
    [
      ['zero', 0, '0%'],
      ['whole number', 50, '50%'],
      ['one hundred', 100, '100%'],
      ['decimal', 99.5, '99.5%'],
      ['negative', -5, '-5%'],
      ['value above 100 (not capped)', 150, '150%'],
    ].forEach(([label, value, expected]) =>
      it(label, () => expect(toPercent(value)).to.equal(expected)));

    it('returns a string', () => {
      expect(toPercent(50)).to.be.a('string');
    });

    it('does not scale fractions (0.5 gives "0.5%")', () => {
      expect(toPercent(0.5)).to.equal('0.5%');
    });

    it('does not round (callers must round first)', () => {
      expect(toPercent(0.1 + 0.2)).to.equal('0.30000000000000004%');
    });
  });

  describe('combined with roundTo for the progress display', () => {
    it('shows one third as 33.33%', () => {
      expect(toPercent(roundTo((1 / 3) * 100, 2))).to.equal('33.33%');
    });

    it('shows two thirds as 66.67%', () => {
      expect(toPercent(roundTo((2 / 3) * 100, 2))).to.equal('66.67%');
    });

    it('shows 99.5% as "100%" when rounded to whole numbers', () => {
      expect(toPercent(roundTo(99.5, 0))).to.equal('100%');
    });
  });
});