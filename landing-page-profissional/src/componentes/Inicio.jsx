import { perfil } from "../dados";

export default function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="inicio-texto">
        <p className="etiqueta">{perfil.titulo} · {perfil.cidade}</p>
        <h1>{perfil.nome}</h1>
        <p className="frase">{perfil.frase}</p>
        <div className="botoes">
          <a className="botao" href="#projetos">Ver projetos</a>
          <a className="botao vazado" href="#contato">Contato</a>
        </div>
      </div>
      <div className="moldura">
        <img src={perfil.foto} alt={perfil.fotoAlt} />
      </div>
    </section>
  );
}
