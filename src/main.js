import { loadData } from "./js/dataInvetory/inventory.js";
import { renderPlantCard } from "./js/components/plantCard.js";
import { renderWeatherValues } from "./js/components/meteoValues.js";
import { showLoader, hiddeLoading } from "./js/components/loading.js";
import { savePlants, getSavedPlants } from "./js/services/storageService.js";
import { requestCityWeather } from "./js/services/weatherService.js";
import { addPlant, editPlant, deletePlant } from "./js/events/inventoryEvents.js";
import { searchFilter, selectCategory, sortPlants } from "./js/utils/filters.js";

const cityInput = document.getElementById('city-input');  
const buttonWeatherSearch = document.getElementById('weather-search-btn');

async function app(){
  try{
    showLoader();

    await loadData();

    const savedData = getSavedPlants('plants');

    console.log(savedData)
    renderPlantCard(savedData);
    editPlant();
    addPlant();
    deletePlant();
    searchFilter(savedData);
    selectCategory(savedData);
    sortPlants(savedData);

    const weatherData = await requestCityWeather('safi');
    console.log(weatherData)
    renderWeatherValues(weatherData);

    buttonWeatherSearch.addEventListener('click', async ()=>{
      const weatherData = await requestCityWeather(cityInput.value);
      console.log(weatherData);
      renderWeatherValues(weatherData, cityInput.value);
    })

  } catch(error){
    console.error(error)
  } finally {

    hiddeLoading();

  }
    
}

document.addEventListener('DOMContentLoaded', app);
