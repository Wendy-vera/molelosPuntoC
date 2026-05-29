const express = require("express");
const pqrs = express.Router();

const {
    crearPQRS,
    listarPQRS,
    consultarPQRS,
    actualizarPQRS,
    eliminarPQRS
} = require("../controller/pqrsController.js");

pqrs.post('/', crearPQRS);

pqrs.get('/', listarPQRS);

pqrs.get('/:id',consultarPQRS);

pqrs.put('/:id', actualizarPQRS);

pqrs.delete('/:id', eliminarPQRS);

module.exports = pqrs;