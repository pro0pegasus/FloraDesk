import { dialogForm } from "../components/plantForm.js";
import { getSavedPlants, savePlants } from "../services/storageService.js";
import { renderPlantCard } from "../components/plantCard.js";
import { renderKpis } from "../components/kpis.js";

const plantsContainer = document.getElementById('plants-container');
const dialogContainer = document.getElementById('dialog-container');
const addPlantEL = document.getElementById('add-plant-btn');

function validateInput(plant){
    if(!plant.category.trim() || !plant.name.trim() || !plant.name.trim() ||
        !plant.scientificName.trim() || !plant.watering.trim()
        || !plant.exposition.trim()){
        return;
    }
    if(plant.quantity === null || plant.price === null || plant.price < 1 || plant.quantity < 1){
        return;
    }
}

export function addPlant(){
    addPlantEL.addEventListener('click', ()=>{

        const dialog = dialogForm();
        const form = dialog.querySelector('form');

        dialogContainer.appendChild(dialog);
        dialog.showModal();

        document.querySelector('.btn-annuler').addEventListener('click', () => {
            dialog.close();
        });

        dialog.addEventListener('close', ()=>{
            dialog.remove()
        })

        form.addEventListener('submit', (e)=>{

            e.preventDefault()

            const plants = getSavedPlants('plants');
            console.log(plants)
            const formData = new FormData(form);
            const plant = Object.fromEntries(formData.entries());

            if(!plant.category.trim() || !plant.name.trim() || !plant.name.trim() ||
                !plant.scientificName.trim() || !plant.watering.trim()
                || !plant.exposition.trim()){
                return;
            }

            if(plant.quantity === null || plant.price === null || plant.price < 1 || plant.quantity < 1){
                return;
            }

            plant.id = crypto.randomUUID();
            plant.name = plant.name.trim();
            plant.scientificName = plant.scientificName.trim();
            plant.image = plant.image.trim();
            plant.price = Number(plant.price);
            plant.quantity = Number(plant.quantity);
            
            plants.unshift(plant);
            savePlants('plants', plants)

            renderKpis(plants);
            renderPlantCard(plants);

            dialog.close();  
        });

    }); 

}

export function editPlant(){

    plantsContainer.addEventListener('click', (e)=>{
        const editButton = e.target.closest('.edit-button');

        if(!editButton){
            return;
        }

        const clickedCard = editButton.closest('.plant-card')

        const cardId = clickedCard.dataset.id;

        const currentplants = getSavedPlants('plants');
        const plantToEdit = currentplants.find(element =>{
            return element.id === cardId
        })

        if(!plantToEdit){
            return;
        }

        const dialog = dialogForm();
        const form = dialog.querySelector('form');

        // pré-remplissage du formulaire avec les valeurs de la plante
        Object.keys(plantToEdit).forEach(key => {
            if (form.elements[key]) {
                form.elements[key].value = plantToEdit[key];
            }
        });

        dialogContainer.appendChild(dialog)
        dialog.showModal();

        document.querySelector('.btn-annuler').addEventListener('click', () => {
            dialog.close();
        });

        dialog.addEventListener('close', () => {
            dialog.remove();
        });

        form.addEventListener('submit', (e)=>{
            e.preventDefault()

            const plants = getSavedPlants('plants');

            const formData = new FormData(form);
            const plant = Object.fromEntries(formData.entries());

            if(!plant.category.trim() || !plant.name.trim() || !plant.name.trim() ||
                !plant.scientificName.trim() || !plant.watering.trim()
                || !plant.exposition.trim()){
                return;
            }
            
            if(plant.quantity === null || plant.price === null || plant.price < 1 || plant.quantity < 1){
                return;
            }

            const updatePlants = plants.map(element =>{
                if (element.id === cardId){
                    return {
                        ...element,
                        name: plant.name.trim(),
                        category: plant.category,
                        price: Number(plant.price),
                        quantity: Number(plant.quantity),
                        scientificName: plant.scientificName.trim(),
                        image: plant.image.trim(),
                        watering: plant.watering,
                        exposition: plant.exposition
                    }
                } 
                return element;
            })

            savePlants('plants', updatePlants);

            renderKpis(updatePlants);
            renderPlantCard(updatePlants);

            dialog.close();
        });
        
    });
}


export function deletePlant(){

    plantsContainer.addEventListener('click', (e)=>{
        const editButton = e.target.closest('.delete-button');

        if(!editButton){
            return;
        }

        const clickedCard = editButton.closest('.plant-card')

        const cardId = clickedCard.dataset.id;

        const currentplants = getSavedPlants('plants');
        const plantToDeleteIndex = currentplants.findIndex(element =>{
            return element.id === cardId
        })

        if(!confirm(`Supprimer « ${currentplants[plantToDeleteIndex].name} » de l'inventaire ?`)){
            return;
        }

        currentplants.splice(plantToDeleteIndex, 1);        

        savePlants('plants', currentplants);

        renderKpis(currentplants);
        renderPlantCard(currentplants);
    })
}