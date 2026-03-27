import { useState, useEffect } from "react";

function App() {
  const [transacoes, setTransacoes] = useState([]);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("entrada"); // 🔥 novo

  useEffect(() => {
    fetch("http://localhost:3001/transacoes")
      .then(res => res.json())
      .then(data => setTransacoes(data));
  }, []);

  const adicionar = () => {
    const nova = {
      descricao,
      valor,
      tipo,
      categoria: "Geral" // simples por enquanto
    };

    fetch("http://localhost:3001/transacoes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(nova)
    })
      .then(res => res.json())
      .then(data => {
        setTransacoes([...transacoes, data]); // 🔥 melhor usar data
      });
  };

  // 🔥 cálculos
  const totalEntradas = transacoes
    .filter(t => t.tipo === "entrada")
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const totalSaidas = transacoes
    .filter(t => t.tipo === "saida")
    .reduce((acc, t) => acc + Number(t.valor), 0);

  const saldo = totalEntradas - totalSaidas;

  return (
    <div>
      <h1>Controle Financeiro</h1>

      {/* 🔥 RESUMO */}
      <h2>Resumo</h2>
      <p>Entradas: R$ {totalEntradas}</p>
      <p>Saídas: R$ {totalSaidas}</p>
      <p>Saldo: R$ {saldo}</p>

      {/* FORM */}
      <input
        placeholder="Descrição"
        onChange={e => setDescricao(e.target.value)}
      />

      <input
        placeholder="Valor"
        type="number"
        onChange={e => setValor(e.target.value)}
      />

      {/* 🔥 NOVO CAMPO */}
      <select onChange={e => setTipo(e.target.value)}>
        <option value="entrada">Entrada</option>
        <option value="saida">Saída</option>
      </select>

      <button onClick={adicionar}>Adicionar</button>

      {/* LISTA */}
      <ul>
        {transacoes.map((t, index) => (
          <li key={index}>
            {t.descricao} - R$ {t.valor} ({t.tipo})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;