import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { useState } from 'react'

const SearchBox = ({updateInfo}) => {
    let [city, setCity] = useState("");
    let [error,setError] = useState(false);
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "eb3e51fc8867ef12bb7c23ac0b0a7fab";

    let getWeatherInfo = async ()=>{
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonResponse = await response.json();
            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
            };
            console.log(result);
            return result;
        } catch (err){
            throw err;
        }
    }
     
    let handleChange = (e)=>{
        setCity(e.target.value);
    }

    let handleSubmit = async (e)=>{
        try{ 
            e.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        } catch (err){
            setError(true);
        }
    }

    return (
    <div className='text-center text-xl'>
        <form onSubmit={handleSubmit}>
            <TextField value={city} onChange={handleChange} id='city' label='City Name' variant='outlined' required /><br /><br />
            <Button variant='contained' type='submit'> Search </Button>
        </form>
        {error && <p className='text-center text-sm mt-2 text-red-500 underline'>No such place exists!</p>}
    </div>
    )
}

export default SearchBox;