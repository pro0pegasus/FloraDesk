import { errorMessage } from "./erreur.js";
import { errorComponent } from "../components/erreurCard.js";

async function requestCityPositionAPI(city) {

    try {

        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);

        if (!response.ok){
            errorMessage(response);
            errorComponent(response);
        }

        const data = await response.json();
        return data.results[0];
        
    } catch(error) {
        console.log(error);
    }

}

async function requestCityWeatherFromPosition(latitude, longitude) {

    try {

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,cloud_cover,pressure_msl,wind_speed_10m,precipitation,weather_code&daily=precipitation_probability_max&forecast_days=1&timezone=auto`);

        if (!response.ok){
            errorMessage(response);
            errorComponent(response);
        }
            
        const data = await response.json();
        return data;
         
    } catch (error) {
        console.log(error);
        if(error){
            errorComponent(error);
        }
    }

}

export async function requestCityWeather(city) {

    const cityPosition = await requestCityPositionAPI(city);
    if (!cityPosition){
        return false; 
    } 

    const cityWeather = await requestCityWeatherFromPosition(cityPosition.latitude, cityPosition.longitude);
    if (!cityWeather){
        return false;  
    } 
    return [cityWeather,cityPosition];

}