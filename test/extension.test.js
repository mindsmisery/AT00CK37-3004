/**
 * Unit tests for misc/fileUtils.js/getExtension.
 * For app requirement of checking that an imported save file is a .json file.
 */
import { expect } from 'chai';
import { getExtension } from '../src/misc/fileUtils.js';

describe('getExtension', () => {
  describe('files with an extension', () => {
    const cases = [
        ['plain file name', 'save.json', 'json'],
        ['full path', '/path/to/file.json', 'json'],
        ['case is preserved', '/path/to/file.JSON', 'JSON'],
        ['several dots', 'backup.2026-12-13.json', 'json'],
        ['double extension uses the last part', 'archive.tar.gz', 'gz'],
        ['non-JSON extension', '/path/to/file.txt', 'txt'],
        ['trailing dot', '/path/to/file.', ''],
    ];
    cases.forEach(([label, input, expected]) =>
        it(`extracts: ${label}`, () => expect(getExtension(input)).to.equal(expected)));

    it('supports a case-insensitive .json check', () => {
        expect(getExtension('SAVE.JSON').toLowerCase()).to.equal('json');
    });

    describe('known bugs and unspecified behaviour', () => {
        it.skip('returns an empty string for a file name without a dot (issue #1)', () => {
            expect(getExtension('/path/to/file')).to.equal('');
        });

        // invalid input should be treated as "no extension".
        it.skip('returns an empty string for null (issue #3)', () => {
            expect(getExtension(null)).to.equal('');
        });

        it.skip('returns an empty string for undefined (issue #3)', () => {
            expect(getExtension(undefined)).to.equal('');
        });
    });
  });
});
