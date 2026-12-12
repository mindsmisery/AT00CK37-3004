import { expect } from 'chai';
import { chunk } from '../src/collections/arrayCollectionUtils.js'

describe('chunk (smoke test)', () => {
  it('splits an array into pages', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).to.deep.equal([[1, 2], [3, 4], [5]]);
  });
});