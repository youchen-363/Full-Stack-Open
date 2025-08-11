import { useState, useEffect } from "react"
import countryService from './services/countries'
import Country from './components/Country'

const App = () => {
  const [name, setName] = useState('')
  const [countries, setCountries] = useState(null)
  const [information, setInformation] = useState(null)
  const [showCountry, setShowCountry] = useState(null)
  
  const handleShowCountry = (country) => {
    console.log(country)
    setShowCountry(showCountry === country.name.common ? null : country.name.common)
  }
  
  useEffect(() => {
    countryService.getAll().then(response => {
      setCountries(response)
    })
  }, [])

  useEffect(() => {
    if (name && countries) {
      const filteredCountries = countries.filter((country) =>{
        return country.name.common.toLowerCase().includes(name.toLowerCase())
      })
      if (countries.length == 0) {
        setInformation('')  
      } else if (filteredCountries.length == 1) {
        setInformation(<Country name={filteredCountries[0].name.common} capital={filteredCountries[0].capital} area={filteredCountries[0].area} languages={filteredCountries[0].languages} flagImage={filteredCountries[0].flags.png} flagName={filteredCountries[0].flag}></Country>)
      } else if (filteredCountries.length <= 10) {
        setInformation(
          filteredCountries.map((c, idx) => {
            return (
            <li key={idx}>
              {c.name.common} 
              <button onClick={() => handleShowCountry(c)}>{showCountry === c.name.common ? 'Hide' : 'Show'}</button>
              {showCountry === c.name.common && <Country name={c.common} capital={c.capital} area={c.area} languages={c.languages} flagImage={c.flags.png} flagName={c.flag} /> }
            </li>
            )
          })
        )
      } else {
        setInformation('Too many matches, specify another filter')
      }
    } else {
      setInformation(null)
    }
  }, [name, showCountry])
  
  const handleFindCountry = event => setName(event.target.value)
  return (
    <div>
      find countries <input value={name} onChange={handleFindCountry}></input>
      <div>
        {information}
      </div>
    </div>
  )
}

export default App