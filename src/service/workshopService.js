
const { workshops } = require('../model/db');
const { Workshop } = require('../model/entities');

async function getUuid() {
  const { v4 } = await import('uuid');
  return v4;
}


async function criarWorkshop({ totalVagas, tema, data, valor }) {
  const uuidv4 = await getUuid();
  const novo = new Workshop(uuidv4(), totalVagas, totalVagas, tema, data, valor);
  workshops.push(novo);
  return novo;
}

function listarWorkshops() {
  return workshops;
}

module.exports = { criarWorkshop, listarWorkshops };