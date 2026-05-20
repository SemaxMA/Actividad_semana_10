const express = require('express');
const routes = require('./src/routes/scrapeRoutes.js'); 

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/api', routes);

app.listen(PORT, () => {
    console.log(`=== Servidor ejecutándose correctamente ===`);
    console.log(`Prueba tu endpoint en: http://localhost:${PORT}/api/productos`);
});