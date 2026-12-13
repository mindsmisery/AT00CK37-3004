/**
 * Unit tests for validation/numberValidationUtils.js (isInteger).
 * Requirement for validating integer values within application.
 */
import { expect } from 'chai';
import { isInteger } from '../src/validation/numberValidationUtils.js';

describe('isInteger', () => {
  it('should return true for integer values', () => {
    expect(isInteger(5)).to.be.true;
    expect(isInteger(3.0)).to.be.true;
    expect(isInteger(-0)).to.be.true;
  });
  it('should return false for non-integer values', () => {
    expect(isInteger(0.1)).to.be.false;
    expect(isInteger('10')).to.be.false;
    expect(isInteger(null)).to.be.false;
    expect(isInteger(NaN)).to.be.false;
    expect(isInteger(undefined)).to.be.false;
    expect(isInteger([])).to.be.false;
    expect(isInteger({})).to.be.false;
  });
});