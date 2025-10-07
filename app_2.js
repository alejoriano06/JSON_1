boton = document.getElementById('boton');

boton.addEventListener('click', () =>{
    
    fetch("perfil.JSON")


    .then(response => response.json())


    .then(data =>{
    console.log("llegaron los datos cone exito");



    console.log("nombre", data.nombre);
    console.log("edad", data.edad);
    console.log("profesión", data.profesión);


    console.log(`Hola ${data.nombre}, ¡bienvenido al sistema!`);
})

.catch(error =>{
    console.error("Error al cargar el JSON:", error);
});

})





