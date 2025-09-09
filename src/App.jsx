import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookCard from "./components/BookCard";
import Footer from "./components/Footer";
import { ClipLoader } from "react-spinners";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setBooks(data.docs);
    } catch (err) {
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-4">
      <Header />
      <SearchBar
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
        loading={loading}
      />

      {!searched && (
        <p className="text-center text-xl font-semibold text-black mt-10">
          Welcome to Book Finder! Please enter a book title and click Search.
        </p>
      )}

      {loading && <p className="text-center text-black mt-10">Searching...</p>}

      {error && <p className="text-center text-red-500 mt-10">{error}</p>}

      {searched && !loading && books.length === 0 && (
        <p className="text-center text-gray-600 mt-10">
          No books found. Try a different title.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default App;
