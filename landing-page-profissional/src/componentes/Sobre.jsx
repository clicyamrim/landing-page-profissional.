import { perfil } from "../dados";

export default function Sobre() {
  return (
    <section id="sobre">
      <h2><span>01</span> Sobre mim</h2>
      <p className="texto-largo">{perfil.sobre}</p>
    </section>
  );
}
