import { useState } from "react";

export default function Usuario() {
  const [nome, setNome] = useState("");
  const salvo = localStorage.getItem("usuario_nome") || "";

  function salvar(e) {
    e.preventDefault();
    localStorage.setItem("usuario_nome", nome.trim());
    alert("Usuário salvo!");
  }

  return (
    <section className="card">
      <h1>Usuário</h1>
      <p className="muted">Defina o nome do usuário (salva no navegador).</p>

      <form onSubmit={salvar} className="form">
        <label className="label">
          Nome
          <input
            className="input"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Gustavo"
          />
        </label>

        <button className="btn" type="submit" disabled={!nome.trim()}>
          Salvar
        </button>
      </form>

      <div className="divider" />

      <p>
        <strong>Usuário atual:</strong>{" "}
        {salvo ? salvo : <span className="muted">não definido</span>}
      </p>
    </section>
  );
}

