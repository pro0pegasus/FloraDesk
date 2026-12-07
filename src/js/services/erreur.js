export async function errorMessage(res){

    if(res.status == 404){
        throw Error(`HTTP error! Status: ${response.status}`);
    }
    if (res.status == 500){
        throw Error(`HTTP error! Status: ${response.status}`);
    }
}