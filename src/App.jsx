import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }

    setLoading(true);
    setError(null);

    axios
      .get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`)
      .then((response) => {
        setBooks(response.data.items || []);
      })
      .catch((err) => {
        const status = err.response?.status;
        if (status === 429) {
          setError("API quota หมดแล้ว กรุณารอพรุ่งนี้หรือใช้ API Key ของตัวเอง");
        } else {
          setError(`เกิดข้อผิดพลาด: ${status || "ไม่สามารถเชื่อมต่อได้"}`);
        }
        setBooks([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search books..."
      />
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {books.length > 0 && (
        <ul>
          {books.map((book) => (
            <li key={book.id}>{book.volumeInfo.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
