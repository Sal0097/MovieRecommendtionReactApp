import MovieCard from "../Components/MovieCard"  // "../" to go out of the folder
import { useState } from "react";
import "../Css/Home.css";
import { getPopularMovies, searchMovies } from "../services/api";
import { useEffect } from "react";


function Home() {

    // const movies = [                                         // we will use the api to get data not hard coded array
    //     { id: 1, title: "Bladerunner", release: "2000" },
    //     { id: 2, title: "Johnwick", release: "2020" },
    //     { id: 3, title: "Jurassic World", release: "2015" },
    //     { id: 4, title: "Mission Impossible", release: "2023" }
    // ]
    const [searchQuery, setSearchQuery] = useState(""); // name of the variable and the function to update the variable
    const [movies, setMovies] = useState([])  // storing the movies in an empty list[] in a state so anytime content update the component will rerender automatically
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true) // 
    
    useEffect(() => {
        const popularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (err) {
                console.log(err);
                setError("Failed to load...");
            } finally {
                setLoading(false);
            }
        }
        popularMovies();
    }, []) // the dependency array[] is compared everytime to know when to(render)execute the use effect inner method.


    const handleSearch = async (e) => {
        e.preventDefault() // prevent default behavior of updating the search box (clear it after search button)
        if (!searchQuery.trim()) return;  // wont allow searching is empty string
        if (loading) return; // wont allow to search if loading
        setLoading(true); // indicates we are loading in results

        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults)
            setError(null)
        } catch (err) {
            console.log(err);
            setError("Failed to search movies.....");
        } finally {
            setLoading(false)
        }
        // setSearchQuery("")
    };


    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text"
                    placeholder="Search for movies here"
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} /> {/* allows to type(update state in search box) */}
                <button type="submit" className="search-button">search</button>
            </form>

            {loading ? (<div className="loading">Loading....</div>) :
                error ? (<div className="error-message">{error}</div>) :
                    movies.length > 0 ?
                        (<div className="movies-grid">
                            {movies.map((movie) => (                                  // .map() iterates over each element of an array and executes a specific callback function
                                // movie.title.toLowerCase().startsWith(searchQuery) &&   // shortCircuting with condition that if seach matches with title render as per that (Use api for search this is example)
                                <MovieCard movie={movie} key={movie.id} />)           // react needs a key identifier so it knows which component to update
                            )}
                        </div>) :
                        <div className="no-results">No Movie result ☹️</div>
            }
        </div>
    );
}

export default Home;