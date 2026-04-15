const API = 'https://api.adviceslip.com/advice'
 
// más moderno:
// tema1: fetch
const getCoffees = async () => {
    const consulta = await fetch(API)
    const data  = await consulta.json()
    return data
}
 
// tema 2: DOM
const boton = document.querySelector('#boton')
const lista = document.querySelector('#lista')
const numero = document.querySelector('#numero')

// agregar nueva tarea
boton.addEventListener('click', async () => {
    const data = await getCoffees()
    lista.textContent = `"${data.slip.advice}"`
    numero.textContent = data.slip.id
})
 

 
// más antiguo pero valido
// fetch(API).then(res => {
//     return res.json()
// }).then(data => {
//     console.log(data)
// })