import { useState } from "react";

function lerTarefas() {
  return JSON.parse(localStorage.getItem("tarefas") || "[]");
}
function salvarTarefas(lista) {
  localStorage.setItem("tarefas", JSON.stringify(lista));
}

export default function CadastrarTarefas() {
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [prioridade, setPrioridade] = useState("media");

  const usuario = localStorage.getItem("usuario_nome") || "Usuário";

  function cadastrar(e) {
    e.preventDefault();

    const lista = lerTarefas();
    const nova = {
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      prioridade,
      status: "pendente",
      criadoEm: new Date().toISOString(),
      usuario,
    };

    lista.unshift(nova);
    salvarTarefas(lista);

    setTitulo("");
    setDescricao("");
    setPrioridade("media");

    alert("Tarefa cadastrada!");
  }

  return (
    <section className="card">
      <h1>Cadastrar tarefas</h1>
      <p className="muted">Cria e salva localmente (por enquanto).</p>

      <form onSubmit={cadastrar} className="form">
        <label className="label">
          Título
          <input
            className="input"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Ex: Fazer relatório"
          />
        </label>

        <label className="label">
          Descrição
          <textarea
            className="input"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Detalhes..."
            rows={4}
          />
        </label>

        <label className="label">
          Prioridade
          <select
            className="input"
            value={prioridade}
            onChange={(e) => setPrioridade(e.target.value)}
          >
            <option value="baixa">Baixa</option>
            <option value="media">Média</option>
            <option value="alta">Alta</option>
          </select>
        </label>

        <button className="btn" type="submit" disabled={!titulo.trim()}>
          Cadastrar
        </button>
      </form>
    </section>
  );
}


