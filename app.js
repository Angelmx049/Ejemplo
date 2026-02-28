const btnSearch = document.getElementById("btnSearch");
const contentData = document.getElementById("contentData");
const inputSearch = document.getElementById("inputSearch")

const obtenerDatos = async () => {
        const id = inputSearch.value;

         if (id === "") {
            contentData.innerHTML = `<div class="alert alert-warning" role="alert"> Por favor ingresa un ID de Pokémon</div>`;
            return;
        }
        const response = await fetch(` https://pokeapi.co/api/v2/pokemon/${id}`);
        console.log(response);

        if (!response.ok) {
            contentData.innerHTML = `<div class="alert alert-danger">El Pokémon no fue encontrado</div>`;
            return;
        }

        const data = await response.json();
        console.log(data);

        contentData.innerHTML = "<h2>Pokemones</h2>"

        data.forms.forEach(forms =>{
            const divX = document.createElement("div");
            divX.classList.add("col-md-4")

            divX.innerHTML = `
            <div class="card" style="width: 18rem;">
            <img src="${data.sprites.front_shiny}" class="card-img-top">
            <div class="card-body">
                <h5 class="card-title">${forms.name}</h5>
            </div>
            </div>`
            contentData.appendChild(divX);
});
}



btnSearch.addEventListener("click", obtenerDatos);