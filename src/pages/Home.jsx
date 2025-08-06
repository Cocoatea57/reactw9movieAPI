import {React, use, useState} from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'


function Home() {
    const[inputValue, setInputValue] = useState('')

    const url = `https://www.omdbapi.com/?s=${inputValue}&apikey=fd3b9b8a`
    const [movies, setMovies] = useState([])

    

    function handleInput(e){
        e.preventDefault()
        setInputValue(e.target.value)     
    }
    // function handleInput(e){
function keyPress(e){
    if(e.key === 'Enter'){
        fetchMovies()
}}

        const fetchMovies = async () => {
            setMovies([])
            
            
            
            
            try{
                if (!inputValue.trim()) return;
                      
                
                const response = await axios.get(url)
                console.log(response.data.Search)
                if(response.data.Search) {
                setMovies(response.data.Search)}
                else {
                    setMovies([])
                    alert('No movies found. Please try a different search.')
                }

                
            }catch(error) {
                console.log(error, 'Error fetching movies')
            }
        }
  return (
    <div>
        <h1 className="text-3xl font-bold underline">Welcome to the Movie Search Box</h1>
        <p className="mt-4">Explore the latest movies and find your favorites!</p>
        
        <input type="text" className='w-1/2 border m-5 p-2 ' placeholder='Enter movie title here' 
        name='movieName' value={inputValue} onChange={handleInput} onKeyDown={keyPress} />
        <button className='bg-blue-500 text-white p-2 rounded' onClick={fetchMovies} >Search</button>
        <div className='mt-5'>
            <h2 className='text-2xl font-semibold'>Search Results</h2>
            <p>Results will be displayed below ⬇️⬇️⬇️</p> 
               <div className='grid grid-cols-4 gap-4'>{
                movies.map((movie) => ( 
                   <div key={movie.imdbID} className=' p-4 rounded shadow-xl text-left hover:shadow-2xl hover:shadow-blue-500 transition-shadow duration-300'>
                    <img src={movie.Poster} alt={movie.Title} className=' hover:scale-120 transition-transform duration-300 w-full h-[300px]' />
                    <Link to={`/Details/${movie.imdbID}`} className='text-blue-600 hover:underline'>
                        <h1 >Title: <strong>{movie.Title}</strong></h1>
                    </Link>
                    <p>Year: {movie.Year}</p>
                    <p>Type: {movie.Type}</p>
                   </div>
                ))}
                </div>
            
        </div>


    </div>
  )
}

export default Home