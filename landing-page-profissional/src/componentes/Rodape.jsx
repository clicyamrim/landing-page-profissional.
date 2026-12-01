import { perfil } from "../dados";

export default function Rodape() {
  return (
    <footer className="rodape">
      <p>{perfil.nome} · {perfil.cidade} · {perfil.ano}</p>
    </footer>
  );
}
