import { loadData } from "./js/dataInvetory/inventory.js";
import { renderPlantCard } from "./js/components/plantCard.js";

async function app(){
  const plantsData = await loadData();
  
  renderPlantCard(plantsData);
}

document.addEventListener('DOMContentLoaded', app);