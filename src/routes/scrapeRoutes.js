const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');

router.get('/productos', scrapeController.obtenerDatosScraping);

module.exports = router;