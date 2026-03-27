const express = require('express');
const cors = require('cors');

const app = express();

// Permite receber
app.use(cors());
app.use(express.json());

// Banco temporário (array)
let transacoes = [];

// ROTA GET (buscar todas as transações)
app.get('/transacoes', (req, res) => {
  res.json(transacoes);
});

// 🔥 AQUI É O PASSO 4 (DENTRO DO POST)
app.post('/transacoes', (req, res) => {

  // 📥 1. Pegando dados do frontend
  const { descricao, valor, tipo, categoria } = req.body;

  // 🧱 2. Criando objeto da transação
  const nova = {
    descricao,
    valor,
    tipo,
    categoria,
    data: new Date()
  };

  // 💾 3. Salvando no "banco"
  transacoes.push(nova);

  // 📤 4. Retornando resposta
  res.json(nova);
});

// Iniciar servidor
app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});

