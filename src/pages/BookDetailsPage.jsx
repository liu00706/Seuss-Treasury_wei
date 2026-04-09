import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`https://seussology.info/api/books/${id}`);

        if (!response.ok) {
          throw new Error('Failed to fetch book details.');
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!book) {
    return <p>No book found.</p>;
  }

  return (
    <section className="book-details">
      <Link to="/books" className="back-link">
        ← Back to Books
      </Link>

      <h2>{book.title}</h2>

      <img
        src={book.image}
        alt={book.title}
        className="details-cover"
      />

      <p className="book-description">{book.description}</p>
    </section>
  );
}