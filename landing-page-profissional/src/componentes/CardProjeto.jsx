export default function CardProjeto({ projeto }) {
  return (
    <article className="card-projeto">
      <img src={projeto.imagem} alt={projeto.imagemAlt} />
      <div>
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <p className="tecnologias">{projeto.tecnologias.join(" · ")}</p>
        <p className="links">
          <a href={projeto.github} target="_blank" rel="noreferrer">Código no GitHub</a>
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noreferrer">Ver online</a>
          )}
        </p>
      </div>
    </article>
  );
}
