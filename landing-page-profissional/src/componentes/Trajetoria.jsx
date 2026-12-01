import { trajetoria } from "../dados";

export default function Trajetoria() {
  return (
    <section id="trajetoria">
      <h2><span>05</span> Trajetória</h2>
      <ol className="linha-tempo">
        {trajetoria.map((t) => (
          <li key={t.id}>
            <h3>{t.etapa}</h3>
            <p>{t.texto}</p>
            {t.link && (
              <a href={t.link} target="_blank" rel="noreferrer">Ver no GitHub</a>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}