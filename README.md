# API de Inscrição em Workshops

Esta API permite o registro de palestrantes, participantes, workshops e inscrições em workshops, com autenticação JWT e documentação Swagger.

## Funcionalidades
- Registro de palestrante
- Registro de participante
- Criação e listagem de workshops
- Inscrição de participantes em workshops
- Consulta de inscrições (por participante ou geral)
- Autenticação JWT para palestrantes e participantes
- Documentação Swagger disponível em `/api/docs`

## Camadas do Projeto
- **routes**: Rotas da API
- **controllers**: Lógica dos endpoints
- **service**: Regras de negócio
- **model**: Modelos de dados e banco em memória

## Autenticação
- Palestrantes: acesso total (registro, criação de workshops, inscrições, listagem geral)
- Participantes: apenas consulta de suas inscrições
- Login retorna token JWT, obrigatório para endpoints protegidos

## Como rodar o projeto

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor:
   ```bash
   npm start
   ```
3. Acesse a documentação Swagger em: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## Endpoints principais

Veja detalhes de todos os endpoints, modelos e exemplos de resposta na documentação Swagger.

## Banco de Dados
- Utiliza armazenamento em memória (os dados são perdidos ao reiniciar o servidor).

---

> Projeto desenvolvido para fins de demonstração.
