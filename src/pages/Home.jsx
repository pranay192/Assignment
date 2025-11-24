// import MovieCard from "../components/MovieCard";
// import { useState, useEffect } from "react";
// import { searchMovies, getPopularMovies } from "../services/api";
// import '../css/Home.css';

// function Home() {
//     const [searchQuery, setSearchQuery] = useState("");
//     const [movies, setMovies] = useState([]);
//     const [error, setError] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const loadPopularMovies = async () => {
//             try {
//                 const popularMovies = await getPopularMovies();
//                 setMovies(popularMovies);
//             } catch (err) {
//                 setError("Failed to load movies.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         loadPopularMovies();
//     }, []);

//     const handleSearch = async (e) => {
//         e.preventDefault();
//         try {
//             const results = await searchMovies(searchQuery);
//             setMovies(results);
//         } catch (err) {
//             setError("Search failed.");
//         }
//         setSearchQuery("");
//     };

//     return (
//         <div className="home">
//             <form onSubmit={handleSearch} className="search-form">
//                 <input
//                     type="text"
//                     placeholder="Search for Movies"
//                     className="search-input"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//                 <button type="submit" className="search-button">Search</button>
//             </form>

//             {loading && <p>Loading...</p>}
//             {error && <p className="error">{error}</p>}

//             <div className="movies-grid">
//                 {movies.map((movie) => (
//                     <MovieCard movie={movie} key={movie.id} />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Home;






// import { useState, useEffect } from "react";
// import { searchMovies, getPopularMovies } from "../services/api";
// import MovieCard from "../components/MovieCard";

// function Home() {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [movies, setMovies] = useState([]);
//   const [selectedMovie, setSelectedMovie] = useState(null);
//   const [trailerUrl, setTrailerUrl] = useState(null);

//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const [isSearchMode, setIsSearchMode] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const fetchMovies = async (pageNum = 1) => {
//     setLoading(true);
//     const data = isSearchMode
//       ? await searchMovies(searchQuery, pageNum)
//       : await getPopularMovies(pageNum);

//     setMovies(data.movies);
//     setTotalPages(data.totalPages);
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchMovies(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [page]);

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!searchQuery.trim()) return;
//     setPage(1);
//     setIsSearchMode(true);
//     fetchMovies(1);
//   };

//   const clearSearch = () => {
//     setSearchQuery("");
//     setIsSearchMode(false);
//     setPage(1);
//     fetchMovies(1);
//   };

//   // Fetch Trailer (YouTube online)
//   const fetchTrailer = async (movieId) => {
//     const response = await fetch(
//       `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=b54a6a27658a2a2c09c19cff9d1fad98`
//     );
//     const data = await response.json();
//     const trailer = data.results.find((v) => v.type === "Trailer");
//     setTrailerUrl(trailer ? `https://www.youtube.com/embed/${trailer.key}` : null);
//   };

//   const openDetails = (movie) => {
//     setSelectedMovie(movie);
//     fetchTrailer(movie.id);
//   };

//   return (
//     <div className="home">
//       <h1 className="title">🎬 Movie Explorer</h1>

//       <form onSubmit={handleSearch} className="search-form">
//         <input
//           type="text"
//           placeholder="Search movies"
//           value={searchQuery}
//           onChange={(e) => setSearchQuery(e.target.value)}
//           className="search-input"
//         />
//         <button className="search-btn">Search</button>
//         {isSearchMode && <button className="clear-btn" onClick={clearSearch}>✖</button>}
//       </form>

//       {loading ? <p className="loading">Loading...</p> : (
//         <div className="movies-grid">
//           {movies.map((movie) => (
//             <MovieCard key={movie.id} movie={movie} onOpenDetails={openDetails} />
//           ))}
//         </div>
//       )}

//       <div className="pagination">
//         <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>⬅ Prev</button>
//         <span className="page-indicator">{page}</span>
//         <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next ➡</button>
//       </div>

//       {selectedMovie && (
//         <div className="modal" onClick={() => setSelectedMovie(null)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <h2>{selectedMovie.title}</h2>

//             {trailerUrl ? (
//               <iframe width="100%" height="315" src={trailerUrl} allowFullScreen></iframe>
//             ) : (
//               <p>No Trailer Available</p>
//             )}

//             <p className="overview">{selectedMovie.overview || "No overview available."}</p>
//             <button className="close-btn" onClick={() => setSelectedMovie(null)}>Close</button>
//           </div>
//         </div>
//       )}

//       {/* Styles inside same file */}
//       <style>{`
//         .home { padding: 20px; text-align: center; }

//         .title {
//           font-size: 38px;
//           font-weight: 800;
//           background: linear-gradient(90deg, #6D28D9, #3B82F6);
//           -webkit-background-clip: text;
//           color: transparent;
//         }

//         .search-form {
//           margin: 25px 0;
//           display: flex;
//           gap: 10px;
//           justify-content: center;
//           flex-wrap: wrap;
//         }
//         .search-input {
//           padding: 12px 18px;
//           width: 300px;
//           border-radius: 40px;
//           border: 2px solid #6D28D9;
//           transition: 0.3s;
//         }
//         .search-input:focus { transform: scale(1.04); }

//         .search-btn, .clear-btn {
//           border: none;
//           padding: 11px 20px;
//           border-radius: 40px;
//           cursor: pointer;
//           color: white;
//           font-size: 16px;
//         }
//         .search-btn {
//           background: linear-gradient(90deg, #6D28D9, #3B82F6);
//         }
//         .clear-btn {
//           background: #E11D48;
//         }

//         .loading {
//           font-size: 22px;
//           font-weight: bold;
//           animation: pulse 1.1s infinite;
//           background: linear-gradient(90deg, #6D28D9, #3B82F6);
//           -webkit-background-clip: text;
//           color: transparent;
//         }
//         @keyframes pulse {
//           0%,100% { opacity: 0.35; }
//           50% { opacity: 1; }
//         }

//       .movies-grid {
//   display: grid;
//   gap: 25px;
//   padding: 15px;
//   animation: fade .7s;
//   grid-template-columns: repeat(5, 1fr);  /* 🟢 4 cards per row */
// }

// /* Laptop */
// @media (max-width: 1280px) {
//   .movies-grid {
//     grid-template-columns: repeat(4, 1fr);
//   }
// }

// /* Tablet */
// @media (max-width: 900px) {
//   .movies-grid {
//     grid-template-columns: repeat(3, 1fr);
//   }
// }

// /* Mobile */
// @media (max-width: 580px) {
//   .movies-grid {
//     grid-template-columns: repeat(2, 1fr);
//   }
// }

//         @keyframes fade {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .pagination {
//           margin: 30px 0;
//           display: flex;
//           gap: 20px;
//           align-items: center;
//           justify-content: center;
//         }
//         .pagination button {
//           padding: 10px 16px;
//           border-radius: 40px;
//           border: none;
//           background: linear-gradient(90deg, #6D28D9, #3B82F6);
//           color: white;
//           cursor: pointer;
//           transition: 0.25s;
//         }
//         .pagination button:disabled { opacity: .45; cursor: not-allowed; }
//         .pagination button:hover:not(:disabled) { transform: scale(1.05); }

//         .page-indicator {
//           padding: 8px 18px;
//           border-radius: 40px;
//           background: #222;
//           color: #fff;
//           font-size: 18px;
//           font-weight: 700;
//         }

//         .modal {
//           position: fixed;
//           inset: 0;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background: rgba(0,0,0,0.75);
//           backdrop-filter: blur(2px);
//           z-index: 999;
//         }
//         .modal-content {
//           width: 90%;
//           max-width: 600px;
//           background: #0E0E10;
//           padding: 25px;
//           border-radius: 20px;
//           animation: modalPop .4s ease;
//           text-align: center;
//         }
//         @keyframes modalPop {
//           from { transform: scale(.8); opacity: 0; }
//           to { transform: scale(1); opacity: 1; }
//         }
//         .overview { margin-top: 12px; opacity: 0.8; line-height: 1.5; }
//         .close-btn {
//           margin-top: 20px;
//           padding: 10px 20px;
//           background: #E11D48;
//           border: none;
//           color: white;
//           border-radius: 40px;
//           font-size: 16px;
//           cursor: pointer;
//         }

//         @media (max-width: 480px) {
//           .title { font-size: 30px; }
//           .search-input { width: 260px; }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Home;



import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState(null);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchMovies = async (pageNum = 1) => {
    setLoading(true);
    const data = isSearchMode
      ? await searchMovies(searchQuery, pageNum)
      : await getPopularMovies(pageNum);

    setMovies(data.movies);
    setTotalPages(data.totalPages);
    setLoading(false);
  };

  useEffect(() => {
    fetchMovies(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setPage(1);
    setIsSearchMode(true);
    fetchMovies(1);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setIsSearchMode(false);
    setPage(1);
    fetchMovies(1);
  };

  // Fetch Trailer (YouTube online)
  const fetchTrailer = async (movieId) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=b54a6a27658a2a2c09c19cff9d1fad98`
    );
    const data = await response.json();
    const trailer = data.results.find((v) => v.type === "Trailer");
    setTrailerUrl(trailer ? `https://www.youtube.com/embed/${trailer.key}` : null);
  };

  const openDetails = (movie) => {
    setSelectedMovie(movie);
    fetchTrailer(movie.id);
  };

  return (
    <div className="home">
      <h1 className="title">🎬 Movie Explorer</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button className="search-btn">Search</button>
        {isSearchMode && <button className="clear-btn" onClick={clearSearch}>✖</button>}
      </form>

      {loading ? <p className="loading">Loading...</p> : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onOpenDetails={openDetails} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>⬅ Prev</button>
        <span className="page-indicator">{page}</span>
        <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next ➡</button>
      </div>

      {selectedMovie && (
        <div className="modal" onClick={() => setSelectedMovie(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedMovie.title}</h2>

            {trailerUrl ? (
              <iframe width="100%" height="315" src={trailerUrl} allowFullScreen></iframe>
            ) : (
              <p>No Trailer Available</p>
            )}

            <p className="overview">{selectedMovie.overview || "No overview available."}</p>
            <button className="close-btn" onClick={() => setSelectedMovie(null)}>Close</button>
          </div>
        </div>
      )}

      {/* Styles inside same file */}
      <style>{`
        .home { padding: 20px; text-align: center; }

        .title {
          font-size: 38px;
          font-weight: 800;
          background: linear-gradient(90deg, #6D28D9, #3B82F6);
          -webkit-background-clip: text;
          color: transparent;
        }

        .search-form {
          margin: 25px 0;
          display: flex;
          gap: 10px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .search-input {
          padding: 12px 18px;
          width: 300px;
          border-radius: 40px;
          border: 2px solid #6D28D9;
          transition: 0.3s;
        }
        .search-input:focus { transform: scale(1.04); }

        .search-btn, .clear-btn {
          border: none;
          padding: 11px 20px;
          border-radius: 40px;
          cursor: pointer;
          color: white;
          font-size: 16px;
        }
        .search-btn {
          background: linear-gradient(90deg, #6D28D9, #3B82F6);
        }
        .clear-btn {
          background: #E11D48;
        }

        .loading {
          font-size: 22px;
          font-weight: bold;
          animation: pulse 1.1s infinite;
          background: linear-gradient(90deg, #6D28D9, #3B82F6);
          -webkit-background-clip: text;
          color: transparent;
        }
        @keyframes pulse {
          0%,100% { opacity: 0.35; }
          50% { opacity: 1; }
        }

        .movies-grid {
          display: grid;
          gap: 20px;
          grid-template-columns: repeat(auto-fit, minmax(210px, 2fr));
          padding: 20px;
          animation: fade .7s;
        }
        @keyframes fade {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .pagination {
          margin: 30px 0;
          display: flex;
          gap: 20px;
          align-items: center;
          justify-content: center;
        }
        .pagination button {
          padding: 10px 16px;
          border-radius: 40px;
          border: none;
          background: linear-gradient(90deg, #6D28D9, #3B82F6);
          color: white;
          cursor: pointer;
          transition: 0.25s;
        }
        .pagination button:disabled { opacity: .45; cursor: not-allowed; }
        .pagination button:hover:not(:disabled) { transform: scale(1.05); }

        .page-indicator {
          padding: 8px 18px;
          border-radius: 40px;
          background: #222;
          color: #fff;
          font-size: 18px;
          font-weight: 700;
        }

        .modal {
          position: fixed;
          inset: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,0.75);
          backdrop-filter: blur(2px);
          z-index: 999;
        }
        .modal-content {
          width: 90%;
          max-width: 600px;
          background: #0E0E10;
          padding: 25px;
          border-radius: 20px;
          animation: modalPop .4s ease;
          text-align: center;
        }
        @keyframes modalPop {
          from { transform: scale(.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .overview { margin-top: 12px; opacity: 0.8; line-height: 1.5; }
        .close-btn {
          margin-top: 20px;
          padding: 10px 20px;
          background: #E11D48;
          border: none;
          color: white;
          border-radius: 40px;
          font-size: 16px;
          cursor: pointer;
        }

        @media (max-width: 480px) {
          .title { font-size: 30px; }
          .search-input { width: 260px; }
        }
      `}</style>
    </div>
  );
}

export default Home;



// import MovieCard from "../components/MovieCard";
// import { useState, useEffect } from "react";
// import { searchMovies, getChineseDramas } from "../services/api";
// import '../css/Home.css';

// function Home() {
//     const [searchQuery, setSearchQuery] = useState("");
//     const [movies, setMovies] = useState([]);
//     const [error, setError] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const loadChineseDramas = async () => {
//             try {
//                 const dramas = await getChineseDramas();
//                 setMovies(dramas);
//             } catch (err) {
//                 setError("Failed to load Chinese dramas.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         loadChineseDramas();
//     }, []);

//     const handleSearch = async (e) => {
//         e.preventDefault();

//         if (!searchQuery.trim()) return;  // ignore empty queries

//         setLoading(true);
//         setError(null);

//         try {
//             const results = await searchMovies(searchQuery);
//             setMovies(results);
//         } catch (err) {
//             setError("Search failed.");
//         } finally {
//             setLoading(false);
//         }

//         setSearchQuery("");
//     };

//     return (
//         <div className="home">
//             <form onSubmit={handleSearch} className="search-form">
//                 <input
//                     type="text"
//                     placeholder="Search for Movies"
//                     className="search-input"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//                 <button type="submit" className="search-button">Search</button>
//             </form>

//             {loading && <p>Loading...</p>}
//             {error && <p className="error">{error}</p>}

//             <div className="movies-grid">
//                 {movies.length === 0 && !loading && <p>No movies found.</p>}
//                 {movies.map((movie) => (
//                     <MovieCard movie={movie} key={movie.id} />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Home;





// import MovieCard from "../components/MovieCard";
// import { useState, useEffect } from "react";
// import { searchMovies, getKoreanDramas } from "../services/api";
// import '../css/Home.css';

// function Home() {
//     const [searchQuery, setSearchQuery] = useState("");
//     const [movies, setMovies] = useState([]);
//     const [error, setError] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const loadKoreanDramas = async () => {
//             try {
//                 const dramas = await getKoreanDramas();
//                 console.log("Korean Dramas:", dramas);

//                 setMovies(dramas);
//             } catch (err) {
//                 setError("Failed to load Korean dramas.");
//             } finally {
//                 setLoading(false);
//             }
//         };
//         loadKoreanDramas();
//     }, []);

//     const handleSearch = async (e) => {
//         e.preventDefault();

//         if (!searchQuery.trim()) return;  // ignore empty queries

//         setLoading(true);
//         setError(null);

//         try {
//             const results = await searchMovies(searchQuery);
//             setMovies(results);
//         } catch (err) {
//             setError("Search failed.");
//         } finally {
//             setLoading(false);
//         }

//         setSearchQuery("");
//     };

//     return (
//         <div className="home">
//             <form onSubmit={handleSearch} className="search-form">
//                 <input
//                     type="text"
//                     placeholder="Search for Movies"
//                     className="search-input"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                 />
//                 <button type="submit" className="search-button">Search</button>
//             </form>

//             {loading && <p>Loading...</p>}
//             {error && <p className="error">{error}</p>}

//             <div className="movies-grid">
//                 {movies.length === 0 && !loading && <p>No movies found.</p>}
//                 {movies.map((movie) => (
//                     <MovieCard movie={movie} key={movie.id} />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Home;

