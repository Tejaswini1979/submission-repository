import { useState, useEffect } from 'react'
import axios from 'axios'

const Country = ({ country }) => {
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    const api_key = import.meta.env.VITE_SOME_KEY
    if (api_key) {
      axios
        .get(`https://api.openweathermap.org/data/2.5/weather?q=${country.capital[0]}&appid=${api_key}&units=metric`)
        .then(res => setWeather(res.data))
        .catch(() => {})
    }
  }, [country])

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>capital {country.capital[0]}</p>
      <p>area {country.area}</p>

      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages || {}).map(lang => <li key={lang}>{lang}</li>)}
      </ul>

      <img src={country.flags.png} alt={`flag of ${country.name.common}`} width="150" />

      {weather && (
        <div>
          <h3>Weather in {country.capital[0]}</h3>
          <p>temperature {weather.main.temp} Celsius</p>
          <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="weather icon" />
          <p>wind {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  )
}

const App = () => {
  const [countries, setCountries] = useState([])
  const [filter, setFilter] = useState('')

  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(res => setCountries(res.data))
  }, [])

  const filtered = filter
    ? countries.filter(c => c.name.common.toLowerCase().includes(filter.toLowerCase()))
    : []

  const handleShow = (country) => {
    setFilter(country.name.common)
  }

  let content
  if (filter === '') {
    content = <p>Search for a country by name</p>
  } else if (filtered.length > 10) {
    content = <p>Too many matches, specify another filter</p>
  } else if (filtered.length === 1) {
    content = <Country country={filtered[0]} />
  } else {
    content = filtered.map(c => (
      <p key={c.cca3}>
        {c.name.common} <button onClick={() => handleShow(c)}>show</button>
      </p>
    ))
  }

  return (
    <div>
      <div>
        find countries <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>
      {content}
    </div>
  )
}

export default App
