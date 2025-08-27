import { useState } from 'react'
import './App.css'
import Country from "./components/Country"

function App() {
  const [countries, setCountries] = useState([
    { id: 1, name: "United States", gold: 2, silver: 2, bronze: 3 },
    { id: 2, name: "China", gold: 3, silver: 1, bronze: 0 },
    { id: 3, name: "France", gold: 0, silver: 2, bronze: 2 },
  ]);

  function incrementMedal(countryId, medalType) {
    const countriesMutable = [...countries];
    const countryIdx = countries.findIndex((country) => country.id == countryId);

    countriesMutable[countryIdx][medalType] += 1
    setCountries(countriesMutable)
  }

  function decrementMedal(countryId, medalType) {
    const countriesMutable = [...countries];
    const countryIdx = countries.findIndex((country) => country.id == countryId);

    countriesMutable[countryIdx][medalType] -= 1
    setCountries(countriesMutable)
  }

  function deleteCountry(countryId) {
    setCountries(countries.filter(country => {
      return country.id !== countryId
    }))
  }

  function getTotalMedalCount() {
    return countries.reduce((a, b) => a + b.gold + b.silver + b.bronze, 0);
  }

  return (
    <>
      <h1>Olympic Medals: {getTotalMedalCount()}</h1>
      {countries.map((country) => (
        <Country key={country.id} data={country} onDelete={deleteCountry} onIncrement={incrementMedal} onDecrement={decrementMedal}/>
      ))}
    </>
  )
}

export default App
