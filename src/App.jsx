import { useState } from 'react';
import BookList from './components/BookList/BookList.jsx';
import BookDetails from './components/BookDetails/BookDetails.jsx';

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState('');

  async function fetchBooks() {
    if (loading) return;
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Não foi possível carregar os livros (erro HTTP ${response.status}).`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('A resposta recebida está em um formato inesperado. Tente novamente.');
      setBooks(data);
    } catch (err) {
      setBooks([]);
      setError(err instanceof TypeError ? 'Falha de conexão. Verifique sua internet e tente novamente.' : err.message?.startsWith('Não foi possível carregar os livros (erro HTTP') ? err.message : 'Os dados recebidos estão inválidos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  const visibleBooks = books.filter(book => (book.title ?? '').toLowerCase().includes(filter.trim().toLowerCase()));

  return (
    <main className="catalog-page">
      <header className="masthead"><a className="wordmark" href="#topo"><span className="crest">✦</span> ARCHIVE <small>OF WIZARDING BOOKS</small></a><span className="edition">A SMALL COLLECTION <i>·</i> EST. 1997</span></header>
      <section className="hero" id="topo"><div className="hero-copy"><p className="eyebrow">BIBLIOTECA MÁGICA <span>✦</span></p><h1>Catálogo de <br/><em>Livros</em> — Harry Potter</h1><p className="hero-description">Uma coleção de histórias para revisitar. Explore os títulos, datas e detalhes de cada edição.</p><button className="search-button" onClick={fetchBooks} disabled={loading}>{loading ? 'Buscando...' : 'Buscar Livros'}</button></div><div className="hero-illustration" aria-hidden="true"><div className="moon"/><div className="book-stack"><i/><i/><i/><i/></div><span className="spark spark-one">✦</span><span className="spark spark-two">✧</span><span className="hero-caption">THE LIBRARY<br/>IS OPEN</span></div></section>
      <div className="section-divider"><span>01</span><i/><span>COLEÇÃO COMPLETA</span><i/><span>02</span></div>
      {loading && <p className="notice loading-notice" role="status"><span className="spinner"/>Carregando livros...</p>}
      {error && <div className="notice error-notice" role="alert"><span>{error}</span><button onClick={fetchBooks} disabled={loading}>Tentar novamente</button></div>}
      {!loading && !error && searched && books.length === 0 && <p className="notice empty-notice">Nenhum livro foi retornado pela API.</p>}
      <section className="catalog-layout" aria-label="Catálogo de livros"><div className="list-column"><div className="list-heading"><div><p className="eyebrow">A COLEÇÃO</p><h2>Os volumes</h2></div><span className="book-count">{books.length > 0 ? `${visibleBooks.length.toString().padStart(2,'0')} TÍTULOS` : 'AGUARDANDO BUSCA'}</span></div>{searched && books.length > 0 && <label className="filter-field"><span aria-hidden="true">⌕</span><input type="search" value={filter} onChange={event => setFilter(event.target.value)} placeholder="Filtrar por título" aria-label="Filtrar livros por título"/></label>}{searched && books.length > 0 ? <><BookList books={visibleBooks} selectedBook={selectedBook} onSelect={setSelectedBook}/>{visibleBooks.length === 0 && <p className="no-results">Nenhum título corresponde à busca.</p>}</> : <p className="pre-search-note">{!searched && !loading && !error ? 'A coleção aparecerá aqui depois da busca.' : ''}</p>}</div><BookDetails book={selectedBook} onClear={() => setSelectedBook(null)}/></section>
      <footer className="catalog-footer"><span>DADOS FORNECIDOS POR <a href="https://github.com/fedeperin/potterapi" target="_blank" rel="noreferrer">POTTERAPI</a></span><span>FRONTEND FRAMEWORKS · AV2</span></footer>
    </main>
  );
}
