export function dialogForm(){
    
    const dialog = document.createElement('dialog')
    dialog.className = 'dialog-container';

    
    dialog.innerHTML = `
        <form class="form-container" novalidate>
            <h3>AJOUTER OU EDITER UNE PLANTE : </h3>
            <div class="plants-input">

                <label for="category">Catégorie : </label>
                <select id="category" name="category">
                    <option value="">Choisir…</option>
                    <option value="Aromatique">Aromatique</option>
                    <option value="Succulente">Succulente</option>
                    <option value="Arbre fruitier">Arbre fruitier</option>
                    <option value="Plante d'intérieur">Plante d'intérieur</option>
                    <option value="Plante ornementale">Plante ornementale</option>
                </select>
                <span class="error-text" id="category-error" aria-live="polite"></span>

                <label for="name">Nom de plante : </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Menthe Verte"

                />
                <span class="error-text" id="name-error" aria-live="polite"></span>

                <label for="price">Prix (DH) : </label>
                <input
                    type="number"
                    id="price"
                    name="price"
                    placeholder="21.50"

                />
                <span class="error-text" id="price-error" aria-live="polite"></span>

                <label for="quantity">Quantité : </label>
                <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    placeholder="25"

                />
                <span class="error-text" id="quantity-error" aria-live="polite"></span>

                <label for="scientificName">Nom scientifique : </label>
                <input 
                    type="text"
                    id="scientificName"
                    name="scientificName"
                    placeholder="Mentha spicata"

                />
                <span class="error-text" id="scientificName-error" aria-live="polite"></span>

                <label for="image">Image (facultatif) : </label>
                <input 
                    type="text"
                    id="image"
                    name="image"
                    placeholder="https://images.unsplash.com/photo-146332072628"

                />
                <span class="error-text" id="image-error" aria-live="polite"></span>

                <label for="watering">Arrosage : </label>
                <select id="watering" name="watering">
                    <option value="">Choisir…</option>
                    <option value="Fréquent">Fréquent</option>
                    <option value="Modéré">Modéré</option>
                    <option value="Faible">Faible</option>
                </select>
                <span class="error-text" id="watering-error" aria-live="polite"></span>

                <label for="exposition">Exposition : </label>
                <select id="exposition" name="exposition">
                    <option value="">Choisir…</option>
                    <option value="Plein soleil">Plein soleil</option>
                    <option value="Mi-ombre">Mi-ombre</option>
                    <option value="Lumière indirecte">Lumière indirecte</option>
                    <option value="Ombre">Ombre</option>
                </select>
                <span class="error-text" id="exposition-error" aria-live="polite"></span>

                <div class="buttons">
                    <button class="btn-ajouter" type="submit">Valider</button>
                    <button class="btn-annuler" id="cancelBtn" type="button">Annuler</button>
                </div>

            </div>
        </form>
        `
    return dialog
}