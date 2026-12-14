import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'

const WeatherApp = () => {
    let [weatherInfo,setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 34.55,
        humidity: 72,
        temp: 29.61,
        tempMax: 29.61,
        tempMin: 29.61,
        weather: "overcast clouds"
    });

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
    }

    return (
    <div>
        <h2 className='underline mb-4'>Weather App</h2>
        <SearchBox updateInfo={updateInfo} />
        <InfoBox info={weatherInfo} />
    </div>
    )
}

export default WeatherApp;