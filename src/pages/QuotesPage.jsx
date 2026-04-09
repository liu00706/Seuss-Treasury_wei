import { useEffect, useState } from 'react';

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const response = await fetch('https://seussology.info/api/quotes/random/10');

        if (!response.ok) {
          throw new Error('Failed to fetch quotes.');
        }

        const data = await response.json();
        setQuotes(data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    }

    fetchQuotes();
  }, []);

  if (loading) {
    return <p>Loading quotes...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <section>
      <h2>Random Quotes</h2>
      <div className="quotes-list">
        {quotes.map((quote) => (
          <article key={quote.id} className="quote-card">
            <p>"{quote.text}"</p>
          </article>
        ))}
      </div>
    </section>
  );
}