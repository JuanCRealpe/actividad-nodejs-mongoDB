const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/prueba");

const usuarioSchema = new mongoose.Schema({
    nombre: String,
    edad: Number
});

const Usuario = mongoose.model("Usuario", usuarioSchema);

app.get("/", async (req, res) => {

    const usuario = await Usuario.create({
        nombre: "Juan",
        edad: 20
    });

    res.send(usuario);
});

app.listen(4000, () => {
    console.log("Servidor iniciado");
});