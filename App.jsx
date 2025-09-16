import { Route, Routes } from "react-router-dom";
import MovieCard from "./Components/MovieCard"
import Home from "./pages/Home";
import Favourite from "./pages/Favourite";
import Navbar from "./Components/Navbar";
import "./Css/App.css";
import { MovieProvider } from "./Context/MovieContext";

function App(){
  const movieNumber =1;


    return (
    <MovieProvider>
      <Navbar />
      {/* Conditional Rendering  if true will print accordingly else other better than if statement in js */}
      {/* {movieNumber == 1 ?(<MovieCard movie={{title:"titanic", release: "2001"}}/>) 
                         : (<MovieCard movie={{title:"FightClub", release: "2003"}}/> )
       
      } */}
      {/* Short Circuting in JS  just like normal working AND OR operators in Java */}
      {/* {movieNumber==1 && <MovieCard movie={{title:"titanic", release: "2001"}}/>} */}

      
      <main className="main-content">
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/favourite" element={<Favourite/>}/>
        </Routes>
      </main>
    </MovieProvider>
  );
}


export default App
