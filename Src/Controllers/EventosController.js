const eventosModels = require('../Models/EventosModel');

exports.getAllEventos = async (req, res) => {
    try {
        const eventos = await eventosModels.getAllEventos();
        res.json(eventos);
    } catch (error) {
        console.error("Erro ao obter eventos:", error);
        res.status(500).json({ error: 'Erro ao obter eventos' });
    }
};

exports.findEventosByName = async (req, res) => {
    const { filtro } = req.query;
    try{
        const eventos = await eventosModels.findEventosByName(filtro);
        if (eventos.length === 0){
            return res.status(404).json({ error: 'Nenhum evento encontrado com esse filtro' });
        }
        res.json(eventos);
    } catch (error) {
        console.error("Erro ao buscar eventos pelo filtro:", error);
        res.status(500).json({ error: 'Erro ao buscar eventos pelo filtro' });
    }
};


exports.getEventoById = async (req, res) => {
    const {id} = req.params;
    try {
        const eventos = await eventosModels.getEventoById(id);
        if (!eventos) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(eventos);
    }catch(error){
        console.error("Erro ao obter evento pelo Id:", error);
        res.status(500).json({error: 'Erro interno ao obter evento por ID'})
    }
};

exports.createEvento = async (req, res) => {
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;

    if (!nome || !organizador || !data_evento || !capacidade || !tipo) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
        }
        try {
            const newEvento = await eventosModels.createEvento({ nome, organizador, data_evento, capacidade, tipo, descricao });
            res.status(201).json(newEvento );
        } catch (error) {
            console.error("Erro ao criar evento:", error);
            res.status(500).json({ error: 'Erro ao criar evento' });
        }
    };

exports.updateEvento = async (req, res) => {
    const  id  = req.params.id;
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;

    if (!nome || !organizador || !data_evento || !capacidade || !tipo) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
        const updateEvento = await eventosModels.updateEvento(id, nome, organizador, data_evento, capacidade, tipo, descricao);
        if (!updateEvento) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(updateEvento);
    } catch (error) {
        console.error("Erro ao atualizar evento:", error);
        res.status(500).json({ error: 'Erro ao atualizar evento' });
    }
};

exports.deleteEvento = async (req, res) => {
    const { id } = req.params;

    try{
        const deletedEvento = await eventosModels.deleteEvento(id);
        if (!deletedEvento) {
            return res.status(404).json({ error: 'Evento não encontrado' });
        }
        res.json(deletedEvento);
    }catch (error) {
        console.error("Erro ao deletar evento:", error);
        res.status(500).json({ error: 'Erro ao deletar evento' });
    }
};

