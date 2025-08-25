import { useState, useRef } from 'react'
import './App.css'
import Country from "./components/Country"

function App() {
  const [countries, setCountries] = useState([
    { id: 1, name: 'United States', gold: 2 },
    { id: 2, name: 'China', gold: 3 },
    { id: 3, name: 'France', gold: 0 }
  ]);
  const medals = useRef([
    { id: 1, name: "gold" },
    { id: 2, name: "silver" },
    { id: 3, name: "bronze" },
  ]);

  function deleteCountry(countryId) {
    console.log('Deleting country ' + countryId);
    setCountries(countries.filter(country => {
      // Arrow function requires explicit return
      return country.id !== countryId
    }))
  }

  return (
    <>
      {countries.map((country) => (
        <Country key={country.id} id={country.id} name={country.name} medals={medals.current} onDelete={deleteCountry} />
      ))}
    </>
  )
}

export default App
