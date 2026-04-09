import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch('https://seussology.info/api/books');

        if (!response.ok) {
          throw new Error('Failed to fetch books.');
        }

        const data = await response.json();
        setBooks(data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section>
      <h2>Books</h2>
      <div className="books-grid">
        {books.map((book) => (
          <article key={book.id} className="book-card">
            <Link to={`/books/${book.id}`}>
              <img
                src={book.image}
                alt={book.title}
                className="book-cover"
              />
            </Link>
            <h3>{book.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}