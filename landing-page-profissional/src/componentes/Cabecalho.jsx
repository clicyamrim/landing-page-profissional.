import { perfil, menu } from "../dados";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <a className="logo" href="#inicio">{perfil.nomeCurto}</a>
      <nav>
        <ul>
          {menu.map((item) => (
            <li key={item.id}>
              <a href={item.href}>{item.texto}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
