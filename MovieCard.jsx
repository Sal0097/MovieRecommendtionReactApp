import "../Css/MovieCard.css";
import { useMovieContext } from "../Context/MovieContext";

function MovieCard({ movie }) {
    const { addFavourites, removeFavourites,isFavourites} = useMovieContext();
    const favourite = isFavourites(movie.id)



    function btnClick(e) {
        e.preventDefault()
        if(favourite){
            removeFavourites(movie.id);
            alert("movie unfavorited 💔") 
            console.log(favourite)
        }else{
            addFavourites(movie);
            alert("movie favorited 🤍") 
            console.log(favourite)
        }
    }

    return (
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                     <button className={`favourite-btn ${favourite ?"active":""}`} onClick={btnClick}>{favourite?"❤️":"🤍"}</button> {/* write the expression to choose className, emoji based on confition*/}
                </div>
            </div>
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>
            </div>
        </div>
    )
}
export default MovieCard

// the movie.title , release_date are all key names sent by the json by tmdb api