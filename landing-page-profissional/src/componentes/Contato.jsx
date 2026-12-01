import { contatos } from "../dados";

export default function Contato() {
  return (
    <section id="contato" className="rosa">
      <h2><span>06</span> Contato</h2>
      <p className="texto-largo">Quer conversar sobre estágio, projeto ou parceria? Me escreva.</p>
      <ul className="contatos">
        {contatos.map((c) => (
          <li key={c.id}>
            <span>{c.nome}</span>
            <a href={c.href} target="_blank" rel="noreferrer">{c.texto}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
