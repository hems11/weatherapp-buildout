import { useEffect,useState } from "react";
import WeatherCard from "./WeatherCard";
import axios from "axios";
import "./WeatherCard.css"; 

function WeatherDisplay({city}) {
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false);
    // const Key = "5338167515b04ddd9f5143012252710";
 
     useEffect(() => {
        if(city){
            setLoading(true);
            axios.get(`https://api.weatherapi.com/v1/current.json`, {
                params: {
                    key: "5338167515b04ddd9f5143012252710",
                    q: city
                }
            })
            .then((response) => {
                setWeatherData(response.data);
            })
            .catch((error) => {
                setLoading(false);
                console.error("Error fetching data:", error);
                alert("Failed to fetch weather data");
            })
            .finally(() => {
                setLoading(false);
            });
        }
    }, [city]);
   
    // useEffect(() => {
    //     if(city){
    //         setLoading(true);
    //         fetch(`https://api.weatherapi.com/v1/current.json?key=${Key}&q=${city}`)
    //         .then((res) => res.json())
    //         .then((data) => {
    //         setLoading(false);

    //         if (data.error) {
    //             setWeatherData(null);
    //         } else {
    //             setWeatherData(data);
    //         }
    //         })
    //         .catch((err) => {
    //             setLoading(false);
    //             console.error("Error fetching countries:", err);
    //             alert("Failed to fetch weather data");
    //         });
    //     }
    // }, [city]);
       
    return(
        <div className="weather-display">
            {loading && <p>Loading data...</p>}
            {!loading && weatherData && (
                <div className="weather-cards">
                     <WeatherCard
                        title="Temperature"
                        data={`${weatherData.current.temp_c} °C`}
                    />
                    <WeatherCard
                        title="Humidity"
                        data={`${weatherData.current.humidity} %`}
                    />
                    <WeatherCard
                        title="Condition"
                        data={weatherData.current.condition.text}
                    />
                    <WeatherCard
                        title="Wind Speed"
                        data={`${weatherData.current.wind_kph} km/h`}
                    />
                </div>
            )}
        </div>
    );
}

export default WeatherDisplay;