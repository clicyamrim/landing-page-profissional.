import { habilidades } from "../dados";

export default function Habilidades() {
  return (
    <section id="habilidades" className="escura">
      <h2><span>03</span> Habilidades</h2>
      <div className="colunas">
        {habilidades.map((g) => (
          <div key={g.id}>
            <h3>{g.grupo}</h3>
            <ul>
              {g.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
