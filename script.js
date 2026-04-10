const baseDeDatos = [
    "https://images.pistonheads.com/nimg/47438/blobid0.jpg",
    "https://i.pinimg.com/originals/15/8a/50/158a50a255f34fdfddcacd83c735fdc7.jpg",
]

/* Para alimentar desde una API (punto 6), se usaría:
   fetch('url_de_la_api')
     .then(response => response.json())
     .then(data => { // mapear datos al arreglo de imagenes })
*/

let elegidas = [];
let bloqueado = false;

function iniciarTablero() {
    const grid = document.getElementById('game-board');
    grid.innerHTML = '';
    
    // Duplicar y barajar
    const mazo = [...baseDeDatos, ...baseDeDatos].sort(() => Math.random() - 0.5);

    mazo.forEach(url => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.valor = url;
        
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">SENA</div>
                <div class="card-back">
                    <img src="${url}">
                </div>
            </div>`;
        
        // 3 y 4. Click para girar y definir estado
        card.addEventListener('click', girarCarta);
        grid.appendChild(card);
    });
}

function girarCarta() {
    if (bloqueado || this.classList.contains('flipped')) return;

    this.classList.add('flipped');
    elegidas.push(this);

    if (elegidas.length === 2) {
        verificarPareja();
    }
}

// 5. Lógica: si son iguales se destapen, si son diferentes se tapen
function verificarPareja() {
    bloqueado = true;
    const [c1, c2] = elegidas;

    if (c1.dataset.valor === c2.dataset.valor) {
        // Son iguales: se mantienen destapadas
        elegidas = [];
        bloqueado = false;
    } else {
        // Son diferentes: se tapan tras una breve espera
        setTimeout(() => {
            c1.classList.remove('flipped');
            c2.classList.remove('flipped');
            elegidas = [];
            bloqueado = false;
        }, 1000);
    }
}

function reiniciar() {
    elegidas = [];
    bloqueado = false;
    iniciarTablero();
}

// Iniciar al cargar
iniciarTablero();