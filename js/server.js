// ejemplo de un servidor abrir en navegador http://localhost:3000
const express = require("express");
const server = express();

server.get("/", (req, res) => {
    res.send("inicio");
});
server.get("/usuarios", (req, res) => {
    res.send("Lista de usuarios");
});

server.get("/productos", (req, res) => {
    res.send("Productos");
});
server.listen(3000, () => {
    console.log("servidor iniciado");
});