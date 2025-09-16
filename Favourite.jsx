import "../Css/Favourites.css";
import { useMovieContext } from "../Context/MovieContext";
import MovieCard from "../Components/MovieCard";


function Favourite() {
    const {favourites} =useMovieContext();
    if(favourites.length>0){
        return(
            <div className="movies-grid">
                {favourites.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />) 
                )}
            </div>
        )
    }

    return (
        <>
            <div className="favorites-empty">
                <h2>No fav movies yet</h2>
                <p>Start adding movies to your favourites and it will appear here</p>
            </div>
        </>
        )
    }

export default Favourite;