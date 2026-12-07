export function stockValue(plants){
    return plants.reduce((total, plant)=>{
        return total + plant.price * plant.quantity;
    }, 0).toLocaleString('fr-FR');
}

export function references(plants){
    const ref = plants.filter(plant=>{
        return plant.quantity > 0;
    });
    return ref.length;
}

export function dispoPalnt(plant){
    return plant.reduce((total, plant)=>{
        return total + plant.quantity
    }, 0).toLocaleString('fr-FR');
}

export function criticStock(plant){
    return plant.reduce((total, plant)=>{
        if(plant.quantity <= 5){
            total +=1
        }
        return total;
    }, 0);
}