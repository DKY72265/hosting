window.addEventListener('load', initScene) // Evento para que cuando se cargue se inicie la escena

//Array de meteoritos en diferentes posiciones
const meteors = [
    { x: 0, y: 0, z: -30 },
    { x: 0, y: 0, z: 30 },
    { x: 30, y: 0, z: 0 },
    { x: -30, y: 0, z: 0 },
    { x: 20, y: 0, z: 20 },
    { x: 20, y: 0, z: -20 },
    { x: -20, y: 0, z: -20 },
    { x: -20, y: 0, z: 20 },
    { x: 15, y: 0, z: 15 },
    { x: 15, y: 0, z: -15 },
    { x: -15, y: 0, z: -15 },
    { x: -15, y: 0, z: 15 }
]

const DeathStars = [
    { x: 0, y: 0, z: -30 },
    { x: 0, y: 0, z: 30 },
    { x: 30, y: 0, z: 0 },
    { x: -30, y: 0, z: 0 },
    { x: 20, y: 0, z: 20 },
    { x: 20, y: 0, z: -20 },
    { x: -20, y: 0, z: -20 },
    { x: -20, y: 0, z: 20 },
    { x: 15, y: 0, z: 15 },
    { x: 15, y: 0, z: -15 },
    { x: -15, y: 0, z: -15 },
    { x: -15, y: 0, z: 15 }
]

//Variables para los meteoritos y la puntuación
let meteor, DeathStar, score = 0, score2 = 0

//Función para lanzar la escena principal
function initScene() {

    //Definimos una variable orbitas en la que añadimos todas las órbitas
    let orbits = document.querySelectorAll('.orbit')

    //Para cada órbita definiermos los meteoritos
    orbits.forEach(orbit => {
        if(Math.random() > 0.5){
            //Para cada meteorito (en la posición del array superior), declaramos una entidad con cada uno de ellos
            meteors.forEach(pos => {

                meteor = document.createElement('a-entity')
                meteor.setAttribute('geometry', { primitive: 'sphere', radius: Math.random() * 3 + 0.5 })
                meteor.setAttribute('material', { shader: 'flat', src: '#meteor', transparent: 'true' })
                meteor.setAttribute('class', 'meteor')
                meteor.object3D.position.set(pos.x, pos.y, pos.z) //Se podría usar setAttribute, pero mejor con objeto3D de Three.js

                meteor.setAttribute('shootable', '') //Añadimos atributo del componente creado más abajo para interactuar con el meteorito

                orbit.appendChild(meteor) //Añadimos el meteorito
            })
        }else{
            //Para cada meteorito (en la posición del array superior), declaramos una entidad con cada uno de ellos
            DeathStars.forEach(pos => {

                DeathStar = document.createElement('a-entity')
                DeathStar.setAttribute('geometry', { primitive: 'sphere', radius: Math.random() * 3 + 0.5 })
                DeathStar.setAttribute('material', { shader: 'flat', src: '#DeathStar' })
                //DeathStar.setAttribute('material', { shader: 'flat', src: '#DeathStar', transparent: 'true' })
                DeathStar.setAttribute('class', 'DeathStar')
                DeathStar.object3D.position.set(pos.x, pos.y, pos.z) //Se podría usar setAttribute, pero mejor con objeto3D de Three.js

                DeathStar.setAttribute('shootable', '') //Añadimos atributo del componente creado más abajo para interactuar con el meteorito

                orbit.appendChild(DeathStar) //Añadimos el meteorito
            })
        }
    })
}

//Función para registrar un nuevo componente a nuestra escena: Shootable
AFRAME.registerComponent('shootable', {
    init: function () {
        this.el.addEventListener('click', () => {
            //console.log('Destruido')
            if(this.el.getAttribute('class') == 'DeathStar'){
                document.querySelector('#Naves').setAttribute('value', `${++score} Naves destruidas`)
            }else{
                document.querySelector('#Meteoros').setAttribute('value', `${++score2} Meteoritos destruidos`)
            }
            this.el.parentNode.removeChild(this.el) //Eliminamos el elemento del DOM (se podría ocultar, pero estaría siempre ahí)
            
            
            
        })
    }
})