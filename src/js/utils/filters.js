const plantSearch = document.getElementById('plant-search');
const plantsContainer = document.getElementById('plants-container');
const emptyState = document.getElementById('empty-state');
const categoryFilter = document.getElementById('category-filter');
const sortPlantsEl = document.getElementById('sort-plants');

import { renderPlantCard } from "../components/plantCard.js";

function filter(searchWord, plantsData){
    if(searchWord === 'all'){
        return plantsData;
    }

    const data = plantsData.filter(element =>{
        return element.name.toLowerCase().includes(searchWord) ||
            element.category.toLowerCase().includes(searchWord)
    })
    return data;
}

export function searchFilter(plantsData){
    plantSearch.addEventListener('input', (e)=>{

        const searchedTerm = e.target.value.toLowerCase().trim();

        const filtredPlant = filter(searchedTerm, plantsData)

        renderPlantCard(filtredPlant);

        if(filtredPlant.length === 0){
            plantsContainer.classList.add('hidden');
            emptyState.hidden = false
        }
        
    });
}

export function selectCategory(plantsData){
    categoryFilter.addEventListener('change', ()=>{
        
        const filtred = filter(categoryFilter.value, plantsData);
        renderPlantCard(filtred);

        if(filtred.length === 0){
            plantsContainer.classList.add('hidden');
            emptyState.hidden = false
        }
    });
}

export function sortPlants(plantsData){
    sortPlantsEl.addEventListener('change', ()=>{

        if(sortPlantsEl.value === 'default') return renderPlantCard(plantsData);

        if(sortPlantsEl.value === 'name-asc'){
            const sortedAsc = [...plantsData].sort((a, b)=>{
                return a.name.charCodeAt(0) - b.name.charCodeAt(0);
            })
            renderPlantCard(sortedAsc);
        }

        if(sortPlantsEl.value === 'name-desc'){
            const sortedDesc = [...plantsData].sort((a, b)=>{
                return b.name.charCodeAt(0) - a.name.charCodeAt(0);
            })
            renderPlantCard(sortedDesc);
        }

        if(sortPlantsEl.value === 'price-asc'){
            const sortedPriceAsc = [...plantsData].sort((a, b)=>{
                return a.price - b.price;
            })
            renderPlantCard(sortedPriceAsc);
        }

        if(sortPlantsEl.value === 'price-desc'){
            const sortedPriceDesc = [...plantsData].sort((a, b)=>{
                return b.price - a.price;
            })
            renderPlantCard(sortedPriceDesc);
        }

        if(sortPlantsEl.value === 'quantity-asc'){
            const sortedQtyAsc = [...plantsData].sort((a, b)=>{
                return a.quantity - b.quantity;
            })
            renderPlantCard(sortedQtyAsc);
        }

        if(sortPlantsEl.value === 'quantity-desc'){
            const sortedQtyDesc = [...plantsData].sort((a, b)=>{
                return b.quantity - a.quantity;
            })
            renderPlantCard(sortedQtyDesc);
        }
    })
}