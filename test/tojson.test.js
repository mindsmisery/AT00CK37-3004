/**
 * Unit tests for conversion/stringConversionUtils.js (toJSON).
 * Requirement for application's exporting save data (export/import round trip).
 */
import { expect } from 'chai';
import { toJSON } from '../src/conversion/stringConversionUtils.js';

describe('toJSON', () => {
  const save = {
    version: 1,
    lastReset: '2026-12-13',
    items: {
      oakChair: { collected: true, count: 2 },
      teaSet: { collected: false, count: 0 },
      note: { name: '', tags: [] },
    },
    nickname: 'Öljy',
    nothing: null,
  };

  describe('normal use', () => {
    it('converts a nested object to a JSON string', () => {
      expect(toJSON({ a: 1, b: 'x', c: [1, 2], d: { e: true } }))
        .to.equal('{"a":1,"b":"x","c":[1,2],"d":{"e":true}}');
    });

    it('returns a string', () => {
      expect(toJSON(save)).to.be.a('string');
    });

    [
      ['number', 5, '5'],
      ['string', 'a', '"a"'],
      ['boolean', true, 'true'],
      ['null', null, 'null'],
      ['empty array', [], '[]'],
      ['empty object', {}, '{}'],
    ].forEach(([label, value, expected]) =>
      it(`converts ${label}`, () => expect(toJSON(value)).to.equal(expected)));
  });

  describe('export/import round trip', () => {
    it('parsing the exported string returns the original save data', () => {
      expect(JSON.parse(toJSON(save))).to.deep.equal(save);
    });

    it('keeps 0, false, empty string, null and empty arrays', () => {
      const parsed = JSON.parse(toJSON(save));
      expect(parsed.items.teaSet.count).to.equal(0);
      expect(parsed.items.teaSet.collected).to.equal(false);
      expect(parsed.items.note.name).to.equal('');
      expect(parsed.items.note.tags).to.deep.equal([]);
      expect(parsed.nothing).to.equal(null);
    });
  });

  describe('JSON limitations (current behaviour)', () => {
    it('drops keys whose value is undefined', () => {
      expect(toJSON({ a: undefined, b: 1 })).to.equal('{"b":1}');
    });

    it('turns undefined array items into null', () => {
      expect(toJSON([undefined])).to.equal('[null]');
    });

    it('turns NaN and Infinity into null', () => {
      expect(toJSON({ n: NaN, i: Infinity })).to.equal('{"n":null,"i":null}');
    });

    it('turns dates into strings, so they do not round-trip as dates', () => {
      expect(toJSON({ d: new Date(0) })).to.equal('{"d":"1970-01-01T00:00:00.000Z"}');
      expect(JSON.parse(toJSON({ d: new Date(0) })).d).to.be.a('string');
    });

    it('loses the contents of Map and Set', () => {
      expect(toJSON({ m: new Map([['a', 1]]), s: new Set([1]) }))
        .to.equal('{"m":{},"s":{}}');
    });

    it('drops function values', () => {
      expect(toJSON({ f() {}, a: 1 })).to.equal('{"a":1}');
    });
  });

  describe('input that cannot be converted', () => {
    it('throws a TypeError for circular references', () => {
      const loop = {};
      loop.self = loop;
      expect(() => toJSON(loop)).to.throw(TypeError);
    });

    it('throws a TypeError for BigInt values', () => {
      expect(() => toJSON({ n: 10n })).to.throw(TypeError);
    });
  });
});