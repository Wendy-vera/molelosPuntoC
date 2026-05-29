const { pqrs } = require("../models/pqrs.model.js");

const crearPQRS = (req, res) => {
    const nuevoPQRS = {
        id: pqrs.length + 1,
        ...req.body
    };
    pqrs.push(nuevoPQRS);

    return res.status(201).json({ mensaje: "PQRS creado", data: nuevoPQRS });
}

const listarPQRS = (req, res) => {
    return res.status(200).json({ mensaje: "Lista de PQRS", data: pqrs });
};

const consultarPQRS = (req, res) => {
    const { id } = req.params;
    const pqr = pqrs.find(p => p.id === parseInt(id));

    return res.status(200).json({ mensaje: "PQRS encontrado por id", data: pqr });
}

const actualizarPQRS = (req, res) => {
    const { id } = req.params;
    const index = pqrs.findIndex(p => p.id === parseInt(id));

    pqrs[index] = { ...pqrs[index], ...req.body };
    return res.status(200).json({ mensaje: "PQRS actualizado", data: pqrs[index] });
};

const eliminarPQRS = (req, res) => {
    const { id } = req.params;
    const index = pqrs.findIndex(p => p.id === parseInt(id));

    const eliminado = pqrs.splice(index, 1);
    return res.status(200).json({ mensaje: "PQRS eliminado", data: eliminado });
};

module.exports = { crearPQRS, listarPQRS, consultarPQRS, actualizarPQRS, eliminarPQRS };
