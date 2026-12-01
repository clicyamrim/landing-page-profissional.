import { servicos } from "../dados";

export default function Servicos() {
  return (
    <section id="servicos">
      <h2><span>02</span> Serviços</h2>
      <ul className="lista-servicos">
        {servicos.map((s) => (
          <li key={s.id}>
            <h3>{s.nome}</h3>
            <p>{s.descricao}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
