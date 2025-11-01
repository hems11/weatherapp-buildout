import { useState } from 'react';
import './App.css';
import SearchCity from './components/SearchCity';
import WeatherDisplay from './components/WeatherDisplay';

function App() {
  const [city, setCity] = useState("");

  const handleSearch = (searchCity) => {
    setCity(searchCity);
  };

  return (
    <div className="App">
      <SearchCity onSearch={handleSearch}/>
      <WeatherDisplay city={city}/>
    </div>
  );
}

export default App;
