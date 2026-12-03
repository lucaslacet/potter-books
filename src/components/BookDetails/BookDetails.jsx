import { useState } from 'react';
import { getPublicationYear } from '../../catalogUtils.js';
import './BookDetails.css';

function BookCover({ url, title }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="cover-frame">
      {url && !failed ? (
        <img src={url} alt={`Capa de ${title || 'livro'}`} onError={() => setFailed(true)} />
      ) : (
        <div className="cover-fallback"><span aria-hidden="true">✦</span><small>Capa indisponível</small></div>
      )}
    </div>
  );
}

export default function BookDetails({ book, onClear }) {
  if (!book) return <aside className="details-panel details-empty"><div className="empty-ornament">✦</div><p>Selecione um livro para visualizar os detalhes.</p><span>✧</span></aside>;
  return <aside className="details-panel" aria-live="polite"><div className="details-topline"><span>DETALHES DO VOLUME</span><button onClick={onClear}>Limpar seleção <span aria-hidden="true">×</span></button></div><div className="details-content"><BookCover key={book.cover} url={book.cover} title={book.title} /><div className="details-copy"><p className="detail-kicker">VOLUME {String(book.number ?? '—').padStart(2,'0')}</p><h2>{book.title || 'Título não informado'}</h2><p className="detail-date">PUBLICADO EM {getPublicationYear(book.releaseDate)}</p><div className="detail-rule"/><p className="detail-description">{book.description || 'Descrição não informada pela API.'}</p><div className="pages-info"><span>PÁGINAS</span><strong>{book.pages ? book.pages.toLocaleString('pt-BR') : 'Não informado'}</strong></div></div></div></aside>;
}
