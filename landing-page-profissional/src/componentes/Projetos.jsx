import { projetos } from "../dados";
import CardProjeto from "./CardProjeto";

export default function Projetos() {
  return (
    <section id="projetos">
      <h2><span>04</span> Projetos</h2>
      <div className="lista-projetos">
        {projetos.map((p) => (
          <CardProjeto key={p.id} projeto={p} />
        ))}
      </div>
    </section>
  );
}
