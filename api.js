const express = require("express")

const app = express()
app.use(express.json())

// "Base de datos" simulada
let tareas = [
    { nombre: "Estudiar Node", estado: "pendiente" },
    { nombre: "Hacer ejercicio", estado: "completada" },
    { nombre: "Leer un libro", estado: "pendiente" }
]

/*
1. Obtener lista de tareas
*/
app.get("/tareas", (req, res) => {
    res.json(tareas)
})

/*
2. Obtener una tarea por nombre
*/
app.get("/tareas/:nombre", (req, res) => {

    const nombre = req.params.nombre

    const tarea = tareas.find(t => t.nombre === nombre)

    if(!tarea){
        return res.status(404).json({mensaje: "Tarea no encontrada"})
    }

    res.json(tarea)
})

/*
3. Obtener tareas pendientes
*/
app.get("/tareas/estado/pendientes", (req,res) => {

    const pendientes = tareas.filter(t => t.estado === "pendiente")

    res.json(pendientes)

})

/*
4. Obtener tareas completadas
*/
app.get("/tareas/estado/completadas", (req,res) => {

    const completadas = tareas.filter(t => t.estado === "completada")

    res.json(completadas)

})

/*
5. Agregar una nueva tarea
*/
app.post("/tareas", (req,res)=>{

    const {nombre, estado} = req.body

    const nuevaTarea = {
        nombre,
        estado
    }

    tareas.push(nuevaTarea)

    res.json({
        mensaje:"Tarea agregada",
        tarea:nuevaTarea
    })

})

/*
6. Actualizar una tarea existente
*/
app.put("/tareas/:nombre",(req,res)=>{

    const nombre = req.params.nombre

    const tarea = tareas.find(t => t.nombre === nombre)

    if(!tarea){
        return res.status(404).json({mensaje:"Tarea no encontrada"})
    }

    tarea.nombre = req.body.nombre || tarea.nombre
    tarea.estado = req.body.estado || tarea.estado

    res.json({
        mensaje:"Tarea actualizada",
        tarea
    })

})

/*
7. Actualizar el estado de una tarea
*/
app.patch("/tareas/:nombre/estado",(req,res)=>{

    const nombre = req.params.nombre

    const tarea = tareas.find(t => t.nombre === nombre)

    if(!tarea){
        return res.status(404).json({mensaje:"Tarea no encontrada"})
    }

    tarea.estado = req.body.estado

    res.json({
        mensaje:"Estado actualizado",
        tarea
    })

})

/*
8. Eliminar una tarea
*/
app.delete("/tareas/:nombre",(req,res)=>{

    const nombre = req.params.nombre

    tareas = tareas.filter(t => t.nombre !== nombre)

    res.json({
        mensaje:"Tarea eliminada"
    })

})


app.listen(3000, ()=>{
    console.log("Servidor corriendo en puerto 3000")
})