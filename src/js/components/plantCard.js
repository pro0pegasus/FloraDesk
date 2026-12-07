const plantsContainer = document.getElementById('plants-container');

export function renderPlantCard(plants){
    
    plantsContainer.innerHTML = '';

    const renderHtml = plants.map(element =>{
        return `
            <article class="plant-card" data-id="${element.id}">

                <div class="plant-image">
                <img
                    src="${element.image}"
                    alt="${element.name}"
                />
                <span class="${element.quantity <= 5 ? 'stock-badge critical' : 'stock-badge available'}">${element.quantity <= 5 ? 'Stock critique': 'En stock'}</span>
                </div>

                <div class="plant-info">
                    <p class="plant-category">${element.category}</p>
                    <h3>${element.name}</h3>
                    <p class="scientific-name">${element.scientificName}</p>

                    <div class="plant-details">
                        <span>Prix unitaire</span>
                        <strong>${element.price} DH</strong>
                    </div>

                    <div class="plant-details">
                        <span>Quantité</span>
                        <strong>${element.quantity} unités</strong>
                    </div>

                    <div class="plant-actions">
                        <button type="button" class="edit-button">
                        <i class="fa-solid fa-pen"></i>
                        Modifier
                        </button>

                        <button type="button" class="delete-button" aria-label="Supprimer Monstera">
                        <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>

            </article>
        `
    }).join('')

    plantsContainer.innerHTML = renderHtml;
}