import { loadData } from "./js/dataInvetory/inventory.js";

async function app(){
  const plantsData = await loadData();
  

}

document.addEventListener('DOMContentLoaded', app);