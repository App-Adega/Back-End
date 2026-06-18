const express = require('express');
const router = express.Router();
const vinhoController = require('../controllers/vinhoController');

router.get('/', vinhoController.listarVinhos);
router.post('/', vinhoController.adicionarVinho);
router.put('/:id', vinhoController.atualizarVinho);
router.delete('/:id', vinhoController.eliminarVinho);

module.exports = router;