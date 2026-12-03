import { getPublicationYear } from '../../catalogUtils.js';
import './BookItem.css';

export default function BookItem({ book, index, selected, onSelect }) {
  return <button className={`book-row ${selected ? 'selected' : ''}`} onClick={onSelect} role="listitem" aria-pressed={selected}><span className="book-number">{String(book.number ?? index + 1).padStart(2, '0')}</span><span className="book-row-copy"><span className="book-title">{book.title || 'Título não informado'}</span><span className="book-year">{getPublicationYear(book.releaseDate)}</span></span><span className="book-arrow" aria-hidden="true">↗</span></button>;
}
