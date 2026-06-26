function mostrarTab(tabId){

const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
    tab.classList.remove("activa");
});

document.getElementById(tabId).classList.add("activa");

}
