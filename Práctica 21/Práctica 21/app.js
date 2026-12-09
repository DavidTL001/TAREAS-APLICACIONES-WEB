const input = document.getElementById('nombre');
const boton = document.getElementById('buscar');
const resultado = document.getElementById('resultado');

function mostrarMensaje(texto, esError){
    resultado.textContent =  '';

    const parrafo = document.createElement('p');
    parrafo.textContent = texto;
    if (esError){
            parrafo.className = 'error';
    }

    resultado.append(parrafo);
}


function mostrarPokemon(data){
    const tipos = data.types.map(type => type.type.name).join(', ');

    const titulo = document.createElement('h2');
    titulo.textContent = data.name + ' (#' + data.id + ')';

    const imagen = document.createElement('img');
    imagen.src = data.sprites.front_default;
    imagen.alt = data.name;

    const altura = document.createElement('p');
    altura.textContent = 'Altura: ' + data.height;

    const peso = document.createElement('p');
    altura.textContent = 'Peso: ' + data.weight;

    const tiposP = document.createElement('p');
    tiposP.textContent = 'Tipos: ' + tipos;

    resultado.textContent = '';
    resultado.append(titulo, imagen, altura, peso, tiposP);



}

function buscarPokemon(){
    const nombre = input.value.toLowerCase().trim();

    if (nombre === ''){
        mostrarMensaje('Escribe un nombre', true);
        return;
    }

    mostrarMensaje('Cargando...', false);

    fetch('https://pokeapi.co/api/v2/pokemon/' + nombre)
        .then(response =>{
            if (!response.ok){
                throw new Error('No encontrado');

            }
            return response.json();
        })
        .then(data =>{
            mostrarPokemon(data);

        })
        .catch(error =>{
            mostrarMensaje('Pokemon no encontrado', true);

        })
}

boton.addEventListener('click', buscarPokemon);
input.addEventListener('keydown', event =>{
    if (event.key === 'Enter'){
        buscarPokemon();
    }
});