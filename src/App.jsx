import { useState } from 'react'
import './App.css'
import Country from "./components/Country"
import NewCountry from './components/NewCountry';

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

  function addNewCountry(name, gold, silver, bronze) {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    const nextId = countries.length > 0
      ? Math.max(...countries.map((c) => c.id)) + 1
      : 1;

    const newCountry = {
      id: nextId,
      name: trimmedName,
      gold: Math.max(0, Number(gold) || 0),
      silver: Math.max(0, Number(silver) || 0),
      bronze: Math.max(0, Number(bronze) || 0),
    };

    setCountries((prev) => [...prev, newCountry]);
  }


  return (
    <>
      <h1>Olympic Medals: {getTotalMedalCount()}</h1>
      {countries.map((country) => (
        <Country key={country.id} data={country} onDelete={deleteCountry} onIncrement={incrementMedal} onDecrement={decrementMedal}/>
      ))}
      <NewCountry onAdd={addNewCountry} />
    </>
  )
}

export default App
