export function getPublicationYear(date) {
  if (typeof date !== 'string' || !date.trim()) return 'Ano não informado';
  const match = date.match(/\b\d{4}\b/);
  return match ? match[0] : 'Ano não informado';
}
