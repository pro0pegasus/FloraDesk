import { loadData } from "./js/dataInvetory/inventory.js";
import { renderPlantCard } from "./js/components/plantCard.js";
import { savePlants, getSavedPlants } from "./js/services/storageService.js";
import { addPlant, editPlant, deletePlant } from "./js/events/inventoryEvents.js";
import { searchFilter, selectCategory, sortPlants } from "./js/utils/filters.js";


async function app(){
  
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
}

document.addEventListener('DOMContentLoaded', app);