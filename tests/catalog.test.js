import test from 'node:test';
import assert from 'node:assert/strict';
import { BOOKS_API_URL, getPublicationYear, loadBooks } from '../src/catalogUtils.js';

test('extrai ano do formato de data ISO', () => assert.equal(getPublicationYear('1997-06-26'), '1997'));
test('extrai ano quando a data usa outro formato textual', () => assert.equal(getPublicationYear('21 July 2007'), '2007'));
test('extrai o ano do formato retornado pela PotterAPI', () => assert.equal(getPublicationYear('Jun 26, 1997'), '1997'));
test('trata datas ausentes ou inválidas', () => {
  assert.equal(getPublicationYear(''), 'Ano não informado');
  assert.equal(getPublicationYear(null), 'Ano não informado');
  assert.equal(getPublicationYear('unknown'), 'Ano não informado');
});
test('consulta a URL exigida e retorna os livros da resposta JSON', async () => {
  let requestedUrl = '';
  const books = [{ number: 1, title: 'Harry Potter', releaseDate: 'Jun 26, 1997' }];
  const result = await loadBooks(async url => {
    requestedUrl = url;
    return { ok: true, json: async () => books };
  });
  assert.equal(requestedUrl, BOOKS_API_URL);
  assert.deepEqual(result, books);
});
test('trata erro HTTP e formato de resposta inválido', async () => {
  await assert.rejects(loadBooks(async () => ({ ok: false, status: 503 })), /HTTP 503/);
  await assert.rejects(loadBooks(async () => ({ ok: true, json: async () => ({ books: [] }) })), /dados recebidos estão inválidos/);
});
test('propaga falha de rede para o tratamento da interface', async () => {
  await assert.rejects(loadBooks(async () => { throw new TypeError('offline'); }), TypeError);
});
