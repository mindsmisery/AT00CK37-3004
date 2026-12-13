/**
 * Unit tests for collections/arrayCollectionUtils.js (chunk).
 * Requirement for application's paged browsing of items.
 */
import { expect } from 'chai';
import { chunk } from '../src/collections/arrayCollectionUtils.js';

describe('chunk', () => {
  describe('normal use', () => {
    [
      ['exact multiple', [1, 2, 3, 4], 2, [[1, 2], [3, 4]]],
      ['remainder on a shorter last page', [1, 2, 3, 4, 5], 2, [[1, 2], [3, 4], [5]]],
      ['size 1', [1, 2, 3], 1, [[1], [2], [3]]],
      ['size equal to length', [1, 2, 3], 3, [[1, 2, 3]]],
      ['size larger than length', [1, 2, 3], 10, [[1, 2, 3]]],
      ['empty array', [], 3, []],
    ].forEach(([label, arr, size, expected]) =>
      it(label, () => expect(chunk(arr, size)).to.deep.equal(expected)));

    it('splits 25 items into pages of 10, 10 and 5', () => {
      const items = Array.from({ length: 25 }, (_, i) => i);
      expect(chunk(items, 10).map((page) => page.length)).to.deep.equal([10, 10, 5]);
    });
  });

  describe('no items hidden or duplicated', () => {
    for (let size = 1; size <= 12; size++) {
      it(`keeps every item in order for size ${size}`, () => {
        const items = Array.from({ length: 10 }, (_, i) => i);
        const pages = chunk(items, size);
        expect(pages.flat()).to.deep.equal(items);
        pages.slice(0, -1).forEach((page) => expect(page).to.have.length(size));
        expect(pages[pages.length - 1].length).to.be.within(1, size);
      });
    }

    it('keeps falsy items', () => {
      expect(chunk([0, '', null, undefined, false], 2))
        .to.deep.equal([[0, ''], [null, undefined], [false]]);
    });

    it('keeps the same object references', () => {
      const item = { id: 1 };
      expect(chunk([item], 1)[0][0]).to.equal(item);
    });
  });

  describe('input handling', () => {
    it('does not modify the input array', () => {
      const input = Object.freeze([1, 2, 3]);
      expect(chunk(input, 2)).to.deep.equal([[1, 2], [3]]);
    });
  });
});