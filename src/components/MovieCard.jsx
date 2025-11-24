// import { useMovieContext } from "../contexts/MovieContext";
// import "../css/MovieCard.css";

// function MovieCard({ movie }) {
//     const { isFavourite, addToFavourites, removeFromFavourites } = useMovieContext();
//     const favourite = isFavourite(movie.id);

//     function onFavouriteClick(e) {
//         e.preventDefault();
//         if (favourite) {
//             removeFromFavourites(movie.id);
//         } else {
//             addToFavourites(movie);
//         }
//     }

//     return (
//         <div className="movie-card">
//             <div className="movie-poster">
//                 <img
//                     src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                     alt={movie.title}
//                 />
//                 <div className="movie-overlay">
//                      <button className={`favorite-btn ${favourite ? "active" : ""}`} onClick={onFavouriteClick}>
//                     ♥
//                 </button>
                    
//                 </div>
//             </div>
//             <div className="movie-info">
//                 <h3>{movie.title}</h3>
//                 <p>{movie.release_date?.split("-")[0]}</p>
            
//             </div>
//         </div>
//     );
// }

// export default MovieCard;

// import { useMovieContext } from "../contexts/MovieContext";
// import { useState } from "react";

// function MovieCard({ movie }) {
//   const { isFavourite, addToFavourites, removeFromFavourites } = useMovieContext();
//   const favourite = isFavourite(movie.id);

//   const [showTrailer, setShowTrailer] = useState(false);
//   const [trailerUrl, setTrailerUrl] = useState(null);

//   async function fetchTrailer() {
//     const res = await fetch(
//       `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=b54a6a27658a2a2c09c19cff9d1fad98`
//     );
//     const data = await res.json();
//     const trailer = data.results.find((v) => v.type === "Trailer");
//     setTrailerUrl(trailer ? `https://www.youtube.com/embed/${trailer.key}` : null);
//     setShowTrailer(true);
//   }

//   function onFavouriteClick(e) {
//     e.preventDefault();
//     e.stopPropagation();
//     favourite ? removeFromFavourites(movie.id) : addToFavourites(movie);
//   }

//   return (
//     <>
//       {/* 🔥 Movie Card */}
//       <div className="movie-card" onClick={fetchTrailer}>
//         <div className="movie-poster">
//           <img
//             src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//             alt={movie.title}
//           />
//           <div className="movie-overlay">
//             <button
//               className={`favorite-btn ${favourite ? "active" : ""}`}
//               onClick={onFavouriteClick}
//             >
//               ♥
//             </button>
//           </div>
//         </div>

//         <div className="movie-info">
//           <h3>{movie.title}</h3>
//           <p className="year">{movie.release_date?.split("-")[0]}</p>
//           {movie.vote_average > 0 && (
//             <p className="rating">⭐ {movie.vote_average.toFixed(1)}</p>
//           )}
//         </div>
//       </div>

//       {/* 🔥 Trailer Modal */}
//       {showTrailer && (
//         <div className="modal" onClick={() => setShowTrailer(false)}>
//           <div className="modal-box" onClick={(e) => e.stopPropagation()}>
//             <h2>{movie.title}</h2>

//             {trailerUrl ? (
//               <iframe width="80%" height="315" src={trailerUrl} allowFullScreen />
//             ) : (
//               <p>No trailer available</p>
//             )}

//             <button className="close-btn" onClick={() => setShowTrailer(false)}>
//               Close
//             </button>
//           </div>
//         </div>
//       )}

//       {/* 🎨 Styles inside same file */}
//       <style>{`
//         .movie-card {
//           background: #cadce5ff;
//           border-radius: 14px;
//           overflow: hidden;
//           cursor: pointer;
//           transition: 0.35s;
//           box-shadow: 0 4px 14px rgba(0,0,0,0.25);
//         }
//         .movie-card:hover {
//           transform: scale(1.05);
//           box-shadow: 0 6px 25px rgba(0,0,0,0.35);
//         }

//         .movie-poster {
//           position: relative;
//         }
//         .movie-poster img {
//           width: 100%;
//           height: 280px;
//           object-fit: cover;
//           transition: 0.35s;
//         }
//         .movie-card:hover img {
//           filter: brightness(0.85);
//         }

//         .movie-overlay {
//           position: absolute;
//           top: 10px;
//           right: 10px;
//         }

//         .favorite-btn {
//           padding: 7px 11px;
//           font-size: 20px;
//           border: none;
//           border-radius: 50%;
//           background: rgba(0,0,0,0.55);
//           color: white;
//           cursor: pointer;
//           transition: 0.25s;
//           opacity: 0;
//         }
//         .movie-card:hover .favorite-btn {
//           opacity: 1;
//         }
//         .favorite-btn.active {
//           background: #E11D48;
//           transform: scale(1.2);
//         }

//         .movie-info {
//           text-align: center;
//           padding: 12px;
//         }
//         .movie-info h3 {
//           font-size: 17px;
//           height: 42px;
//           overflow: hidden;
//         }
//         .year {
//           font-size: 14px;
//           opacity: 0.7;
//         }
//         .rating {
//           margin-top: 4px;
//           font-size: 15px;
//           font-weight: bold;
//           color: #06C167;
//         }

//         /* 📱 Responsive */
//         @media (max-width: 500px) {
//           .movie-poster img {
//             height: 240px;
//           }
//           .movie-card:hover {
//             transform: scale(1.03);
//           }
//         }

//         /* 🔥 Modal */
//         .modal {
//           position: fixed;
//           inset: 0;
//           background: rgba(0,0,0,0.78);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           z-index: 999;
//         }
//         .modal-box {
//           background: #121212;
//           padding: 20px;
//           width: 92%;
//           max-width: 600px;
//           border-radius: 14px;
//           text-align: center;
//           animation: popup .35s ease;
//         }
//         @keyframes popup {
//           from { transform: scale(.8); opacity: 0; }
//           to { transform: scale(1); opacity: 1; }
//         }
//         .close-btn {
//           margin-top: 15px;
//           padding: 8px 16px;
//           background: #E11D48;
//           border: none;
//           color: white;
//           border-radius: 30px;
//           cursor: pointer;
//         }
//       `}</style>
//     </>
//   );
// }

// export default MovieCard;
import { useMovieContext } from "../contexts/MovieContext";
import { useState } from "react";

function MovieCard({ movie }) {
    const { isFavourite, addToFavourites, removeFromFavourites } = useMovieContext();
    const favourite = isFavourite(movie.id);

    const [showTrailer, setShowTrailer] = useState(false);
    const [trailerUrl, setTrailerUrl] = useState(null);

    async function fetchTrailer() {
        const res = await fetch(
            `https://api.themoviedb.org/3/movie/${movie.id}/videos?api_key=b54a6a27658a2a2c09c19cff9d1fad98`
        );
        const data = await res.json();
        const trailer = data.results.find((v) => v.type === "Trailer");
        setTrailerUrl(trailer ? `https://www.youtube.com/embed/${trailer.key}` : null);
        setShowTrailer(true);
    }

    function onFavouriteClick(e) {
        e.preventDefault();
        e.stopPropagation();
        favourite ? removeFromFavourites(movie.id) : addToFavourites(movie);
    }

    return (
        <>
            {/* 🔥 Movie Card */}
            <div className="movie-card" onClick={fetchTrailer}>
                <div className="movie-poster">
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                    />
                    <div className="movie-overlay">
                        <button
                            className={`favorite-btn ${favourite ? "active" : ""}`}
                            onClick={onFavouriteClick}
                        >
                            ♥
                        </button>
                    </div>
                </div>
                <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <p>{movie.release_date?.split("-")[0]}</p>
                </div>
            </div>

            {/* 🔥 Trailer Modal */}
            {showTrailer && (
                <div className="modal" onClick={() => setShowTrailer(false)}>
                    <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                        <h2>{movie.title}</h2>

                        {trailerUrl ? (
                            <iframe
                                width="100%"
                                height="315"
                                src={trailerUrl}
                                allowFullScreen
                            />
                        ) : (
                            <p>No trailer available</p>
                        )}

                        <button className="close-btn" onClick={() => setShowTrailer(false)}>
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* ⭐ Styles inside same file */}
            <style>{`
                .movie-card {
                    border-radius: 14px;
                    overflow: hidden;
                    cursor: pointer;
                    transition: transform 0.35s, box-shadow 0.35s;
                    background: #f3f3f3b0;
                }
                .movie-card:hover {
                    transform: scale(1.05);
                    box-shadow: 0 0 28px rgba(45, 91, 255, 0.35);
                }

                .movie-poster {
                    position: relative;
                }
                .movie-poster img {
                    width: 100%;
                    height: 260px;
                    object-fit: cover;
                    transition: 0.4s;
                }
                .movie-card:hover img {
                    transform: scale(1.09);
                    filter: brightness(0.85);
                }

                .movie-overlay {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                }

                .favorite-btn {
                    background: rgba(0,0,0,0.55);
                    border: none;
                    padding: 8px 12px;
                    border-radius: 50%;
                    color: white;
                    font-size: 20px;
                    cursor: pointer;
                    transition: 0.3s;
                    opacity: 0;
                }
                .movie-card:hover .favorite-btn {
                    opacity: 1;
                }
                .favorite-btn.active {
                    background: #E11D48;
                    transform: scale(1.2);
                }

                .movie-info {
                    padding: 10px;
                    text-align: center;
                }
                .movie-info h3 {
                    font-size: 17px;
                    height: 42px;
                    overflow: hidden;
                    margin-bottom: 4px;
                }

                /* 🔥 Trailer modal */
                .modal {
                    position: fixed;
                    inset: 0;
                    background: rgba(0,0,0,0.78);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    z-index: 999;
                }
                .modal-box {
                    width: 92%;
                    max-width: 600px;
                    background: #121212;
                    padding: 20px;
                    border-radius: 14px;
                    animation: popup 0.35s ease;
                    text-align: center;
                }
                @keyframes popup {
                    from { transform: scale(0.8); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .close-btn {
                    margin-top: 16px;
                    padding: 10px 20px;
                    background: #E11D48;
                    border: none;
                    color: white;
                    cursor: pointer;
                    border-radius: 30px;
                }

                /* 📱 Responsive */
                @media (max-width: 480px) {
                    .movie-poster img {
                        height: 230px;
                    }
                    .movie-card:hover {
                        transform: scale(1.03);
                    }
                }
            `}</style>
        </>
    );
}

export default MovieCard;
