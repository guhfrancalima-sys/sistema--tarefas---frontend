import { useEffect, useMemo, useState } from "react";

function lerTarefas() {
  return JSON.parse(localStorage.getItem("tarefas") || "[]");
}
function salvarTarefas(lista) {
  localStorage.setItem("tarefas", JSON.stringify(lista));
}

export default function AnalisarTarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState("todas");

  useEffect(() => {
    setTarefas(lerTarefas());
  }, []);

  const filtradas = useMemo(() => {
    if (filtro === "todas") return tarefas;
    return tarefas.filter((t) => t.status === filtro);
  }, [tarefas, filtro]);

  function atualizarStatus(id, status) {
    const lista = tarefas.map((t) => (t.id === id ? { ...t, status } : t));
    setTarefas(lista);
    salvarTarefas(lista);
  }

  function remover(id) {
    const lista = tarefas.filter((t) => t.id !== id);
    setTarefas(lista);
    salvarTarefas(lista);
  }

  function limparTudo() {
    if (!confirm("Apagar todas as tarefas?")) return;
    setTarefas([]);
    salvarTarefas([]);
  }

  return (
    <section className="card">
      <div className="row">
        <div>
          <h1>Analisar tarefas</h1>
          <p className="muted">Filtrar, mudar status e apagar.</p>
        </div>

        <button className="btn btn--ghost" onClick={limparTudo} disabled={tarefas.length === 0}>
          Limpar tudo
        </button>
      </div>

      <div className="row">
        <label className="label" style={{ margin: 0 }}>
          Filtro
          <select className="input" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            <option value="todas">Todas</option>
            <option value="pendente">Pendente</option>
            <option value="andamento">Em andamento</option>
            <option value="concluida">Concluída</option>
          </select>
        </label>

        <div className="muted">
          Total: <strong>{filtradas.length}</strong>
        </div>
      </div>

      <div className="divider" />

      {filtradas.length === 0 ? (
        <p className="muted">Nenhuma tarefa encontrada.</p>
      ) : (
        <ul className="list">
          {filtradas.map((t) => (
            <li key={t.id} className="task">
              <div className="task__top">
                <div>
                  <div className="task__title">{t.titulo}</div>
                  {t.descricao && <div className="task__desc">{t.descricao}</div>}

                  <div className="task__meta">
                    <span className={`pill pill--${t.prioridade}`}>prioridade: {t.prioridade}</span>
                    <span className="pill">status: {t.status}</span>
                    <span className="muted">
                      usuário: <strong>{t.usuario}</strong>
                    </span>
                  </div>
                </div>

                <div className="task__actions">
                  <select
                    className="input input--small"
                    value={t.status}
                    onChange={(e) => atualizarStatus(t.id, e.target.value)}
                  >
                    <option value="pendente">Pendente</option>
                    <option value="andamento">Em andamento</option>
                    <option value="concluida">Concluída</option>
                  </select>

                  <button className="btn btn--danger" onClick={() => remover(t.id)}>
                    Apagar
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}


