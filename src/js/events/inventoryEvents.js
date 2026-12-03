import { dialogForm } from "../components/plantForm.js";
import { getSavedPlants, savePlants } from "../services/storageService.js";

const plantsContainer = document.getElementById('plants-container');
const dialogContainer = document.getElementById('dialog-container');
const addPlantEL = document.getElementById('add-plant-btn');


export function addPlant(){
    const dialog = dialogForm();

    addPlantEL.addEventListener('click', ()=>{

        dialogContainer.appendChild(dialog);
        dialog.showModal();

        document.querySelector('.btn-annuler').addEventListener('click', () => {
            dialog.close();
            dialog.remove();
        });

    })


    dialog.addEventListener('submit', (e)=>{

        e.preventDefault()

        const formData = new FormData(e.target);
        const plant = Object.fromEntries(formData.entries());
        plant.id = crypto.randomUUID();

        if(!plant.category.trim() || !plant.name.trim() || !plant.name.trim() ||
            !plant.scientificName.trim() || !plant.image.trim() || !plant.watering.trim()
            || !plant.exposition.trim() || plant.quantity === null || plant.price === null){
            return;
        }

        
        const plants = getSavedPlants('plants');
        plants.unshift(plant);
        savePlants('plants', plants)

        dialog.close();
        dialog.remove();
        window.location.reload();
    })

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

        const dialog = dialogForm();
        dialogContainer.appendChild(dialog)

        if (plantToEdit) {
            const form = dialog.querySelector('form');
            if (form) {
                Object.keys(plantToEdit).forEach(key => {
                    if (form.elements[key]) {
                        form.elements[key].value = plantToEdit[key];
                    }
                });
            }
        }

        dialog.showModal();

        document.querySelector('.btn-annuler').addEventListener('click', () => {
            dialog.close();
            dialog.remove();
        });

        dialog.addEventListener('submit', (e)=>{

        e.preventDefault()

        const formData = new FormData(e.target);
        const plant = Object.fromEntries(formData.entries());

        if(!plant.category.trim() || !plant.name.trim() || !plant.name.trim() ||
            !plant.scientificName.trim() || !plant.image.trim() || !plant.watering.trim()
            || !plant.exposition.trim() || plant.quantity === null || plant.price === null){
            return;
        }
       
        const updatePlants = currentplants.map(element =>{
            if (String(element.id) === String(cardId)){
                return {
                    ...element,
                    name: plant.name,
                    category: plant.category,
                    price: Number(plant.price),
                    quantity: Number(plant.quantity),
                    scientificName: plant.scientificName,
                    image: plant.image,
                    watering: plant.watering,
                    exposition: plant.exposition
                }
            } 
            return element;
        })

        savePlants('plants', updatePlants);

        dialog.close();
        dialog.remove();

        window.location.reload();
    })
        
    })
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
        currentplants.splice(plantToDeleteIndex, 1);        

        savePlants('plants', currentplants);

        window.location.reload();
    })
}