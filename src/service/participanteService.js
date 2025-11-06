
const { participantes } = require('../model/db');
const { Participante } = require('../model/entities');

async function getUuid() {
  const { v4 } = await import('uuid');
  return v4;
}


async function registrarParticipante({ nome, email, telefone }) {
  if (participantes.find(p => p.email === email)) {
    throw new Error('Email já cadastrado');
  }
  const uuidv4 = await getUuid();
  const novo = new Participante(uuidv4(), nome, email, telefone);
  participantes.push(novo);
  return novo;
}

module.exports = { registrarParticipante };