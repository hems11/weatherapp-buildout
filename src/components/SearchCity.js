import { useState } from "react";
import "./SearchCity.css";

function SearchCity({onSearch}) {

    const [searchCity, setSearchCity] = useState("");

    const handleSearch = () => {
        onSearch(searchCity);
    };

    return(
        <div className="search-bar">
            <input 
            type="text" 
            name="search" 
            value={searchCity} 
            onChange={(e) => setSearchCity(e.target.value)} 
            placeholder="Enter city name" 
            />            
            <button onClick={handleSearch}>Search</button>
        </div>
    )
}

export default SearchCity;