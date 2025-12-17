const express = require('express');
const router = express.Router();
const whatsappService = require('../controllers/wpp_service.js');

router.post('/enviar-codigo', async (req, res) => {
    try {
        const { telefone, codigo } = req.body;

        if (!telefone || !codigo) {
            return res.status(400).json({ erro: 'Dados inválidos' });
        }

        await whatsappService.enviarCodigo(telefone, codigo);

        res.json({ sucesso: true });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ erro: err.message });
    }
});

module.exports = router;
