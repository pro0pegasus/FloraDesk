export async function loadData(){
    try{
<<<<<<< HEAD
        const res = await fetch('/data/plants.json');
=======
        const res = await fetch('../../../data/plants.json');
>>>>>>> develop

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
        return editedData;

    } catch(error){
        console.error(error);
    }
}