    import { createContext, useState,useContext ,useEffect } from "react";

    const MovieContext = createContext();

    export const useMovieContext = () => useContext(MovieContext)
    export const MovieProvider = ({children}) => {  //In React, the children prop is a special prop that allows you to pass JSX elements (or components) between the opening and closing tags of a component.
        const[favourites , setFavourites] = useState([])
        useEffect(()=>{
            const storedFavs =localStorage.getItem("favourites") //retrieves the saved data(as string) from browser storage.(there even after reload but only on this device need database for access on any device)
            if(storedFavs) setFavourites(JSON.parse(storedFavs))
            },[])
        useEffect(()=>{
            localStorage.setItem('favourites', JSON.stringify(favourites)) //converts the array into a string before saving. update favourites
        },[favourites])

        const addFavourites =(movie) =>{
            setFavourites(prev =>[...prev, movie])

        }

        const removeFavourites =(movieId) =>{
            setFavourites(prev =>prev.filter(movie => movie.id !== movieId))
        }
            
        const isFavourites =(movieId) =>{
            return favourites.some(movie => movie.id === movieId)
        }

        const values= {
            addFavourites,
            removeFavourites,
            isFavourites,
            favourites

        }


        // MovieContext.Provider → A component you wrap around children to “provide” data.
        //  MovieContext.Consumer → A component you can use to “consume” data (rarely used now, because we have useContext).
        return (<MovieContext.Provider value={values}> 
            {children}
        </MovieContext.Provider>
        );
}