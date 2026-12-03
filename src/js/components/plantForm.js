export function dialogForm(){
    
    const dialog = document.createElement('dialog')
    dialog.className = 'dialog-container';

    dialog.textContent = ''

    dialog.innerHTML = `
        <form class="form-container">
            <h3>AJOUTER OU EDITER UNE PLANTE : </h3>
           <div class="plants-input">

            <label for="category">Categorie: </label>
            <input 
                type="text"
                id="category"
                name="category"
                placeholder = "Aromatique"
                
            />

            <label for="name">Nom de plante : </label>
            <input
                type="text"
                id="name"
                name="name"
                placeholder="Menthe Verte"
                
            />

            <label for="price">Prix: </label>
            <input
                type="number"
                id="price"
                name="price"
                placeholder = "21.50"
                
            />

            <label for="quantity">Qantité: </label>
            <input
                type="number"
                id="quantity"
                name="quantity"
                placeholder = "25"
                
            />

            <label for="scientificName">Nom scientifique: </label>
            <input 
                type="text"
                id="scientificName"
                name="scientificName"
                placeholder = "Aromatique"
                
            />

            <label for="image">Image: </label>
            <input 
                type="text"
                id="image"
                name="image"
                placeholder = "https://images.unsplash.com/photo-146332072628"
                
            />

            <label for="watering">Irrigation: </label>
            <input 
                type="text"
                id="watering"
                name="watering"
                placeholder = "Fréquent"
                
            />

            <label for="exposition">Exposition: </label>
            <input 
                type="text"
                id="exposition"
                name="exposition"
                placeholder = "Mi-ombre"
                
            />

            <div class="buttons">
                <button class="btn-ajouter" type="submit">Valider</button>
                <button class="btn-annuler" id="cancelBtn" type="button">Annuler</button>
            </div>

        </div>
        </form>
        `
    return dialog
}