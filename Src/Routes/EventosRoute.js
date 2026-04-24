const express = require('express');
const router = express.Router();
const eventosController = require('../Controllers/EventosController');

router.get('/', eventosController.getAllEventos);
router.get('/buscar', eventosController.findEventosByName);
router.get('/:id', eventosController.getEventoById);
router.post('/', eventosController.createEvento);
router.put('/:id', eventosController.updateEvento);
router.delete('/:id', eventosController.deleteEvento);


module.exports = router;