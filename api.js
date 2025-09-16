const API_KEY = "7f9caeb65a58e443457eba2fe53050ab";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json()
    return data.results;
}

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`); // no spaces else will cause error
    const data = await response.json()
    return data.results;
}



// ** fetch() sends a GET request to TMDB:
// **await response.json() converts the raw JSON response into a JavaScript object.
// **data.results → TMDB responses usually look like:
//     {
//     "page": 1,
//     "results": [
//         { "id": 1, "title": "Movie1" },
//         { "id": 2, "title": "Movie2" }
//     ]
//     }
// **encodeURIComponent(query) is a JavaScript built-in function that takes any string and converts it into a safe format for URLs.
//     encodeURIComponent("Spider Man 2");
//     "Spider%20Man%202"

// ** export const getPopularMovies = async () => { ... }
//     Marking a function async means:
//     This function always returns a Promise.
//     Inside it, you can use await.

// ** JavaScript doesn’t immediately get the response.
//     It sends a request to the server.
//     While waiting, JavaScript continues running other code (non-blocking).
//     Later, when the server replies, fetch() gives you a Promise (an object representing “a value that will arrive in the future”).


// ** Without async/await
// Same thing, but harder to read:

// export const getPopularMovies = () => {
// return fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
//     .then(response => response.json())
//     .then(data => data.results);
// };
// A Promise is an object that represents the result of an asynchronous operation — something that will complete in the future, not right now.