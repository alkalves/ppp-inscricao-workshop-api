const express = require('express');
const app = express();
const palestranteRoutes = require('./routes/palestranteRoutes');
const participanteRoutes = require('./routes/participanteRoutes');
const workshopRoutes = require('./routes/workshopRoutes');
const inscricaoRoutes = require('./routes/inscricaoRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../resources/swagger.json');

app.use(express.json());

app.use('/api/palestrante', palestranteRoutes);
app.use('/api/participante', participanteRoutes);
app.use('/api/workshop', workshopRoutes);
app.use('/api/inscricao', inscricaoRoutes);

// Endpoint para renderizar o Swagger
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get('/', (req, res) => res.send('API de Inscrição em Workshops'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
