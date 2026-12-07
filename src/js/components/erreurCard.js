export function errorComponent(res){
    const erreurPopup = document.getElementById('erreurPopup');
    erreurPopup.classList.add('error-message')

    const h3 = document.createElement('h3');

    if(res.status == 404){
        h3.textContent = `Erreur, Data n'est pas disponible`
    }
    if(res.status == 500){
        h3.textContent = `Erreur, Serveur probleme`
    }
    
    erreurPopup.appendChild(h3);

}