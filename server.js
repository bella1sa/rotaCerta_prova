const express = require('express');
const app = express();
const { lerArquivo, salvarArquivo } = require('./banco');

app.use(express.json());


app.get('/motoristas', (req, res) => {
  const lista = lerArquivo();
  res.status(200).json(lista);
});


app.get('/motoristas/:id', (req, res) => {
  const lista = lerArquivo();
  const idProcurado = parseInt(req.params.id);
  let motoristaEncontrado = null;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === idProcurado) {
      motoristaEncontrado = lista[i];
      break;
    }
  }

  if (motoristaEncontrado === null) {
    return res.status(404).json({ erro: "Motorista não encontrado!" });
  }
  res.status(200).json(motoristaEncontrado);
});


app.post('/motoristas', (req, res) => {
  const lista = lerArquivo();
  const nomeMotorista = req.body.nome;
  const frotaComercial = req.body.frota;
  const novoId = lista.length + 1;

  const novoMotorista = {
    id: novoId,
    nome: nomeMotorista,
    frota: frotaComercial
  };

  lista.push(novoMotorista);
  salvarArquivo(lista);
  res.status(201).json(novoMotorista);
});


app.delete('/motoristas/:id', (req, res) => {
  const lista = lerArquivo();
  const idProcurado = parseInt(req.params.id);
  let posicao = -1;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].id === idProcurado) {
      posicao = i;
      break;
    }
  }

  if (posicao === -1) {
    return res.status(404).json({ erro: "Motorista não encontrado!" });
  }

  lista.splice(posicao, 1);
  salvarArquivo(lista);
  res.status(200).json({ mensagem: "Motorista removido com sucesso!" });
});

app.listen(3000, () => {
  console.log("servidor rodando na porta http://localhost:3000");
});