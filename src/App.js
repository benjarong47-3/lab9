import React, { useState, useEffect } from 'react';
import './index.css';

//  Key สำหรับ Local Storage
const LOCAL_STORAGE_KEY = 'movieWishlistApp.movies';

function App() {
  const [movies, setMovies] = useState([]);
  const [inputValue, setInputValue] = useState('');

  //  โหลดข้อมูลจาก Local Storage ครั้งแรก
  useEffect(() => {
    const storedMovies = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY));
    if (storedMovies) setMovies(storedMovies);
  }, []);

  //  บันทึกลง Local Storage ทุกครั้งที่ movies เปลี่ยน
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  //  เพิ่มหนังใหม่
  const handleAddMovie = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newMovie = {
      id: Date.now(),
      text: inputValue.trim(),
      watched: false,
    };

    setMovies((prevMovies) => [newMovie, ...prevMovies]);
    setInputValue('');
  };

  // ❌ ลบหนัง
  const handleDeleteMovie = (id) => {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== id));
  };

  // ✅ สลับสถานะ “ดูแล้ว”
  const handleToggleWatched = (id) => {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎬 Movie Wishlist</h1>
        <p>What do you want to watch next?</p>
      </header>

      <main>
        {/* ฟอร์มเพิ่มหนัง */}
        <form className="add-movie-form" onSubmit={handleAddMovie}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g., The Matrix"
          />
          <button type="submit">Add</button>
        </form>

        {/* รายการหนัง */}
        <section className="movie-wishlist">
          <h2>My List</h2>
          {movies.length > 0 ? (
            <ul className="movie-list">
              {movies.map((movie) => (
                <li
                  key={movie.id}
                  className={`movie-item ${movie.watched ? 'watched' : ''}`} // class มีเงื่อนไข
                >
                  {/*  คลิกชื่อหนังเพื่อ toggle watched */}
                  <span onClick={() => handleToggleWatched(movie.id)}>
                    {movie.watched ? '✅ ' : '🎥 '}
                    {movie.text}
                  </span>
                  <button onClick={() => handleDeleteMovie(movie.id)}>
                    &times;
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-list-message">
              Your wishlist is empty. Add a movie to get started!
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;