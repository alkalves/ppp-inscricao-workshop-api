**Objetivo**
Criar uma API para efetuar inscrição em workshops.

 
**Contexto**
- A API possui as seguintes funcionalidades: registro de palestrante, contendo id, nome, especialidade e email; registro de participante, contendo id, nome, email, e telefone; registro do workshop, contendo id, número total de vagas, vagas disponíveis, tema do workshop, data e valor; e inscrição, contendo id, workshopId, participanteId, dataInscricao e valorPago.
- Para que eu possa usar as funcionalidades, preciso fazer login como palestrante.
- Para que o participante possa consultar suas inscrições, ele precisa fazer login como participante. 
- Participantes apenas consultam inscrições nos workshops, palestrantes acessam todas as funcionalidades do sistema.

 
**Regras**
- Não me pergunte nada, só faça.
- A documentação da API deve ser feita com Swagger, em forma de arquivo, crie esse arquivo em uma pasta de recursos. O swagger precisa descrever o modelo JSON da resposta de cada endpoint com base na forma que API for implementada. O Swagger também deve contemplar os status code de erro que serão implementados na API.
- Adicione um endpoint para renderizar o Swagger.
- Construa um arquivo README para descrever o projeto
- Divida a API em camadas: routes, controllers, service e model
- Armazene os dados da API em um banco de dados em memória
- Utilize a biblioteca express para construir a API Rest
- Faça com que a autenticação seja parte do Middleware, utilizando token JWT como modelo de autenticação, e implemente as regras de autenticação seguindo as informações descritas no contexto.
