import { stockValue, references, dispoPalnt, criticStock  } from "../utils/statistics.js";

const totalStockValue = document.getElementById('total-value');
const reference = document.getElementById('total-references');
const plantAvailable = document.getElementById('total-quantity');
const stockCrtique = document.getElementById('critical-stock');

export function renderKpis(plants){
    totalStockValue.textContent = `${stockValue(plants)} DH`;
    reference.textContent = `${references(plants)}`;
    plantAvailable.textContent = `${dispoPalnt(plants)}`;
    stockCrtique.textContent = `${criticStock(plants)}`;
}