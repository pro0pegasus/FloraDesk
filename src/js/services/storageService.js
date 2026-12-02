
export function savePlants(key, value){
    return localStorage.setItem(key, JSON.stringify(value));
}

export function getSavedPlants(key){
    return JSON.parse(localStorage.getItem(key));
}