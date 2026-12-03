import test from 'node:test';
import assert from 'node:assert/strict';
import { getPublicationYear } from '../src/catalogUtils.js';

test('extrai ano do formato de data ISO', () => assert.equal(getPublicationYear('1997-06-26'), '1997'));
test('extrai ano quando a data usa outro formato textual', () => assert.equal(getPublicationYear('21 July 2007'), '2007'));
test('extrai o ano do formato retornado pela PotterAPI', () => assert.equal(getPublicationYear('Jun 26, 1997'), '1997'));
test('trata datas ausentes ou inválidas', () => {
  assert.equal(getPublicationYear(''), 'Ano não informado');
  assert.equal(getPublicationYear(null), 'Ano não informado');
  assert.equal(getPublicationYear('unknown'), 'Ano não informado');
});
