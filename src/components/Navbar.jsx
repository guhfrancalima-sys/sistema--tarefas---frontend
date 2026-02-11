import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="brand">Tarefas</div>

        <nav className="nav">
          <NavLink to="/" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Usuário
          </NavLink>
          <NavLink to="/cadastrar" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Cadastrar tarefas
          </NavLink>
          <NavLink to="/analisar" className={({ isActive }) => (isActive ? "link active" : "link")}>
            Analisar tarefas
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
