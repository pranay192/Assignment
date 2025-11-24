// import "../css/Favourites.css"
// import { useMovieContext } from "../contexts/MovieContext";
// import MovieCard from "../components/MovieCard";

// function Favourites() {
//   const {favourites}=useMovieContext();
//   if(favourites)
//   {
//     return (
//       <div className="favourite">
//         <h2> Your Favourites</h2>
//         <div className="movies-grid">
//           {favourites.map((movie)=>(
//             <MovieCard movie={movie} key={movie.id}/>
//           ))}
//         </div>
//       </div>
    
//     );
//   }
//   return (
//     <div className="favourite-empty">
//       <h2>No Favourite Movies Yet</h2>
//       <p>Start adding movies to your favourites and they will appear here.</p>
//     </div>
//   );
// }

// export default Favourites;

import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourites() {
  const { favourites } = useMovieContext();

  return (
    <div className="favourite-page">
      {favourites.length > 0 ? (
        <>
          <h2 className="fav-title">❤️ Your Favourite Movies</h2>

          <div className="movies-grid">
            {favourites.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        </>
      ) : (
        <div className="favourite-empty">
          <h2>😕 No Favourites Yet</h2>
          <p>Add movies to favourites and they will show up here.</p>
        </div>
      )}

      {/* Styles inside same file */}
      <style>
        {`
          .favourite-page {
            padding: 20px;
            text-align: center;
            animation: fade .6s ease-in-out;
          }

          .fav-title {
            font-size: 34px;
            font-weight: 700;
            margin-bottom: 25px;
            background: linear-gradient(90deg, #4f46e5, #0ea5e9);
            -webkit-background-clip: text;
            color: transparent;
          }

          /* Responsive Movie Grid */
          .movies-grid {
            display: grid;
            gap: 25px;
            padding: 10px;
            justify-content: center;
            grid-template-columns: repeat(5, 1fr);
          }

          /* Laptop */
          @media (max-width: 1280px) {
            .movies-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }

          /* Tablet */
          @media (max-width: 900px) {
            .movies-grid {
              grid-template-columns: repeat(3, 1fr);
            }
          }

          /* Big Phones */
          @media (max-width: 650px) {
            .movies-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          /* Small Phones */
          @media (max-width: 400px) {
            .movies-grid {
              grid-template-columns: repeat(1, 1fr);
            }
          }

          .favourite-empty {
            text-align: center;
            padding-top: 80px;
            animation: fade .6s ease-in-out;
          }

          .favourite-empty h2 {
            font-size: 32px;
            margin-bottom: 10px;
          }

          .favourite-empty p {
            font-size: 16px;
            opacity: .75;
          }

          /* Fade animation */
          @keyframes fade {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}

export default Favourites;
