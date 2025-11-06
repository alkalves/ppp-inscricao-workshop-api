// Modelos de dados para o sistema de inscrição em workshops

class Palestrante {
  constructor(id, nome, especialidade, email) {
    this.id = id;
    this.nome = nome;
    this.especialidade = especialidade;
    this.email = email;
  }
}

class Participante {
  constructor(id, nome, email, telefone) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.telefone = telefone;
  }
}

class Workshop {
  constructor(id, totalVagas, vagasDisponiveis, tema, data, valor) {
    this.id = id;
    this.totalVagas = totalVagas;
    this.vagasDisponiveis = vagasDisponiveis;
    this.tema = tema;
    this.data = data;
    this.valor = valor;
  }
}

class Inscricao {
  constructor(id, workshopId, participanteId, dataInscricao, valorPago) {
    this.id = id;
    this.workshopId = workshopId;
    this.participanteId = participanteId;
    this.dataInscricao = dataInscricao;
    this.valorPago = valorPago;
  }
}

module.exports = { Palestrante, Participante, Workshop, Inscricao };