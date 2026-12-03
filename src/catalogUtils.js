export const BOOKS_API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

export function getPublicationYear(date) {
  if (typeof date !== 'string' || !date.trim()) return 'Ano não informado';
  const match = date.match(/\b\d{4}\b/);
  return match ? match[0] : 'Ano não informado';
}

export async function loadBooks(fetchData = fetch) {
  const response = await fetchData(BOOKS_API_URL);
  if (!response.ok) {
    throw new Error(`Não foi possível carregar os livros (erro HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Os dados recebidos estão inválidos. Tente novamente.');
  }
  return data;
}
