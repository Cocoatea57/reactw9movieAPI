import {React, useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import axios from 'axios'

function Details() {
    const {imdbID } = useParams(); // Assuming you are using useParams to get the movie ID from the URL
    const [movieDetails, setMovieDetails] = useState([]);
    useEffect(() => {
        async function  fetchMovieDetails(){
            const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=fd3b9b8a`;
            const response = await axios.get(url);
            setMovieDetails(response.data);
        }fetchMovieDetails()
    }, [imdbID]);
  return (
    <div>
        <h1 className="text-3xl font-bold underline">Movie Details</h1>
        <p className="mt-4">Details for movie ID: {movieDetails.Title}</p>
        {movieDetails ? (
            <div key={movieDetails.imdbID} className='p-4 rounded shadow-xl text-left text-center '>
                <img src={movieDetails.Poster} alt={movieDetails.Title} className='hover:scale-120 transition-transform duration-300' />
                <h1>Title: <strong>{movieDetails.Title}</strong></h1>
                <p>Year: {movieDetails.Year}</p>
                <p>Type: {movieDetails.Type}</p>  
                <p>IMDB ID: {movieDetails.imdbID}</p>
                <p>Director: {movieDetails.Director}</p>
                <p>Actors: {movieDetails.Actors}</p>   
                <p>Plot: {movieDetails.Plot}</p>
            </div>
        ) : (
            <p>Loading movie details...</p>
        )}
        <Link to="/" className="text-blue-600 hover:underline">Back to Home</Link>
    </div>
  )
}

export default Details