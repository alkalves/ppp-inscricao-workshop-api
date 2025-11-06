
const { inscricoes, workshops } = require('../model/db');
const { Inscricao } = require('../model/entities');

async function getUuid() {
  const { v4 } = await import('uuid');
  return v4;
}


async function inscrever({ workshopId, participanteId, valorPago }) {
  const workshop = workshops.find(w => w.id === workshopId);
  if (!workshop) throw new Error('Workshop não encontrado');
  if (workshop.vagasDisponiveis <= 0) throw new Error('Sem vagas disponíveis');
  const uuidv4 = await getUuid();
  const nova = new Inscricao(uuidv4(), workshopId, participanteId, new Date().toISOString(), valorPago);
  inscricoes.push(nova);
  workshop.vagasDisponiveis--;
  return nova;
}

function listarInscricoesPorParticipante(participanteId) {
  return inscricoes.filter(i => i.participanteId === participanteId);
}

function listarTodasInscricoes() {
  return inscricoes;
}

module.exports = { inscrever, listarInscricoesPorParticipante, listarTodasInscricoes };