const loading = document.getElementById('spinner-loader');

export function showLoader(){
    loading.style.display = 'block';
}

export function hiddeLoading(){
    loading.style.display = 'none';
    document.getElementById('weather-data').hidden = false
}