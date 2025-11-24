// const API_KEY="b54a6a27658a2a2c09c19cff9d1fad98";
// const BASE_URL="https://api.themoviedb.org/3";




// export const getPopularMovies=async ()=>{
//     const response =await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
//     const data=await response.json();
//     return data.results;
// };
// export const searchMovies=async (query)=>{
//     const response =await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
//         query
//     )}`
// );
//     const data=await response.json();
//     return data.results;
// };

const API_KEY = "b54a6a27658a2a2c09c19cff9d1fad98";
const BASE_URL = "https://api.themoviedb.org/3";

// Get popular movies with pagination
export const getPopularMovies = async (page = 1) => {
    const response = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`
    );
    const data = await response.json();
    return {
        movies: data.results,
        currentPage: data.page,
        totalPages: data.total_pages,
    };
};

// Search movies with pagination
export const searchMovies = async (query, page = 1) => {
    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
    );
    const data = await response.json();
    return {
        movies: data.results,
        currentPage: data.page,
        totalPages: data.total_pages,
    };
};




// const API_KEY = "b54a6a27658a2a2c09c19cff9d1fad98";
// const BASE_URL = "https://api.themoviedb.org/3";

// // Get Korean Dramas (TV shows with original language = Korean)
// export const getKoreanDramas = async () => {
//     const response = await fetch(
//         `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_original_language=ko&sort_by=popularity.desc`
//     );

//     if (!response.ok) {
//         throw new Error("Failed to fetch Korean dramas");
//     }

//     const data = await response.json();
//     return data.results;
// };

// // Search movies by query
// export const searchMovies = async (query) => {
//     const response = await fetch(
//         `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
//     );

//     if (!response.ok) {
//         throw new Error("Failed to search movies");
//     }

//     const data = await response.json();
//     return data.results;
// };



