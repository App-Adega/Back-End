const vinhos = require('../models/vinhoModel');

// READ
exports.listarVinhos = (req, res) => {
  res.status(200).json(vinhos);
};

// CREATE
exports.adicionarVinho = (req, res) => {
  const { nome, tipo, uva, nota } = req.body;
  
  if (!nome || !tipo || !uva || !nota) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
  }

  const novoVinho = {
    id: Date.now().toString(),
    nome,
    tipo,
    uva,
    nota
  };

  vinhos.push(novoVinho);
  res.status(201).json(novoVinho);
};

// UPDATE 
exports.atualizarVinho = (req, res) => {
  const { id } = req.params;
  const { nome, tipo, uva, nota } = req.body;

  const index = vinhos.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Vinho não encontrado.' });
  }

  vinhos[index] = { id, nome, tipo, uva, nota };
  res.status(200).json(vinhos[index]);
};

// DELETE
exports.eliminarVinho = (req, res) => {
  const { id } = req.params;
  const index = vinhos.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: 'Vinho não encontrado.' });
  }

  vinhos.splice(index, 1);
  res.status(200).json({ mensagem: 'Vinho deletado com sucesso.' });
};