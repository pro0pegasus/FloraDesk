
export function renderWeatherValues(meteoData, cityName = 'safi'){
    document.getElementById('weather-city').textContent = cityName.charAt(0).toUpperCase() + cityName.slice(1) + ', ' + meteoData[1].country;
    document.getElementById('temperature').textContent = meteoData[0].current.temperature_2m.toFixed(0) + '°';
    document.getElementById('wind-speed').textContent = meteoData[0].current.wind_speed_10m.toFixed(0) + ' Km/h';
    document.getElementById('precipitation').textContent = meteoData[0].current.precipitation*100 + ' %'

    getWeatherIcon(meteoData[0].current.weather_code)

    console.log(meteoData[0].current.weather_code, meteoData[0].current.precipitation*100)
}

function getWeatherIcon(code) {

    const weatherAdvice = document.getElementById('weather-advice');
    const weatherIcon = document.getElementById("wather-icon");
    const wetherDesc = document.getElementById('weather-description')
    
    if (code === 0) {
        weatherIcon.innerHTML = `<i class="fa-solid fa-sun weather-icon" style="color: rgb(255, 212, 59);"></i>`;
        weatherAdvice.textContent = `Forte chaleur :surveiller l'hydratation.`
        wetherDesc.textContent = 'Clair'
    } else if (code <= 3) {
        weatherIcon.innerHTML = `<i class="fa-solid fa-cloud-sun weather-icon" style="color: rgb(255, 212, 59);"></i>`;
        weatherAdvice.textContent = `Forte chaleur :surveiller l'hydratation.`
        wetherDesc.textContent = 'Partiellement nuageux'
    } else if (code <= 48) {
        weatherIcon.innerHTML = `<i class="fa-solid fa-smog weather-icon" style="color: rgb(255, 212, 59);"></i>`;
        weatherAdvice.textContent = `Risque de pluie : réduire l'arrosage extérieur.`
        wetherDesc.textContent = 'nuageux'

    } else if (code <= 67) {
        weatherIcon.innerHTML = `<i class="fa-solid fa-cloud-showers-heavy weather-icon" style="color: rgb(255, 212, 59);"></i>`;
        weatherAdvice.textContent = `Risque de pluie : réduire l'arrosage extérieur.`
        wetherDesc.textContent = 'Pluie'
    }

}