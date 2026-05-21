import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
  // data ashbe jokes er...initially empty array
  const [jokes,setjokes] = useState([])
  
  useEffect(() => {


  // jokhon component load hobe tokhon data fetch hobe...json file convert korte hoy nai karon axios already return kore


    axios.get('/api/jokes')
    .then((response) => {
      setjokes(response.data);
    })
    .catch((error) => {
      console.error('Error fetching jokes:', error);
    });
}, );
  

  return (
    <>
      <h1>code with mahbuba</h1>
      {/* const er value o likhe dibo koto gulo jokes ache ...arry jehetu .length korte hobe */}
      <p> JOKES :{jokes.length}</p>

      {/* jokes k loop kore dibo...loop lagale to key dite hobe na hole optimization er somossa hobe...tai index diye key dibo...key unique hote hobe tai index use kora hoyeche */}
      

      {/* 2nd bracket thakle return kora lagbe eijonne first bracket  er moddhe dewa hoyeche  */}



    {
  jokes.map((joke, index) => (
    <div key={joke.id}>
      <h3>{joke.title}</h3>
      <p>{joke.content}</p>
    </div>
  ))
}

    </>
  )

}

export default App