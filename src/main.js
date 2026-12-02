import { loadData } from "./js/dataInvetory/inventory.js";
import { renderPlantCard } from "./js/components/plantCard.js";
import { savePlants, getSavedPlants } from "./js/services/storageService.js";

async function app(){
  await loadData()
  const plantsData = getSavedPlants('plants');
  
  
  renderPlantCard(plantsData);
}

document.addEventListener('DOMContentLoaded', app);