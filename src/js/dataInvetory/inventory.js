import { savePlants, getSavedPlants } from "../services/storageService.js";

export async function loadData(){
    try{
        if(!getSavedPlants('plants')){
            const res = await fetch('/data/plants.json');

            if(!res.ok){
                if(res.status == 404){
                    throw Error(`Error, page not found: ${res.status}`);
                }
                if(res.status == 500){
                    throw Error(`Error, server error ${res.status}`);
                }
            }
        

            const data = await res.json();

            const editedData = data.plants.map(item => ({
                ...item,
                id: crypto.randomUUID()
            }))

            console.log(editedData)
            savePlants('plants', editedData);       
            return editedData;
        }

    } catch(error){
        console.error(error);
    }
}