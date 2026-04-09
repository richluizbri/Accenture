import { useState } from "react";
import "./App.css";

const vagas = [
  { id: 1, titulo: "Desenvolvedor React Junior", local: "São Paulo - Híbrido", tipo: "Híbrido", area: "Frontend" },
  { id: 2, titulo: "Analista de Cloud AWS", local: "Remoto", tipo: "Remoto", area: "Infraestrutura" },
  { id: 3, titulo: "Engenheiro de Dados", local: "Rio de Janeiro", tipo: "Presencial", area: "Data & AI" },
  { id: 4, titulo: "UX Designer", local: "São Paulo - Híbrido", tipo: "Híbrido", area: "Design" },
];

const cursos = [
  { id: 1, titulo: "React do Zero ao Avançado", duracao: "40h", nivel: "Iniciante", area: "Frontend" },
  { id: 2, titulo: "Cloud Practitioner AWS", duracao: "20h", nivel: "Iniciante", area: "Cloud" },
  { id: 3, titulo: "Python para Análise de Dados", duracao: "35h", nivel: "Intermediário", area: "Data & AI" },
  { id: 4, titulo: "Fundamentos de Agile & Scrum", duracao: "10h", nivel: "Iniciante", area: "Gestão" },
];

function App() {
  const [categoria, setCategoria] = useState("vagas");
  const [favoritos, setFavoritos] = useState(0);
  const [mostrarAviso, setMostrarAviso] = useState(false);
  const lista = categoria === "vagas" ? vagas : cursos;

  function handleAcao() {
    setMostrarAviso(true);
  }
  return (
    <div className="pagina">

      <header className="header">
        <div className="logo">
          <span className="logo-seta">›</span>
          <span className="logo-nome">Accenture</span>
          <span className="logo-tag">Talent Hub</span>
        </div>

        <div className="contador">
          <span className="estrela">★</span>
          <span>{favoritos} favorito{favoritos !== 1 ? "s" : ""}</span>
        </div>
      </header>
      <section className="banner">
        <p className="banner-tag">Plataforma de Desenvolvimento Profissional</p>
        <h2 className="banner-titulo">Encontre sua próxima oportunidade</h2>
        <p className="banner-subtitulo">
          Explore vagas e cursos selecionados para acelerar sua carreira na Accenture.
        </p>
      </section>
      {mostrarAviso && (
        <div className="aviso">
          <span>✅ Sua solicitação foi registrada com sucesso!</span>
          <button onClick={() => setMostrarAviso(false)}>✕</button>
        </div>
      )}

      <div className="botoes">
        <button
          className={categoria === "vagas" ? "ativo" : ""}
          onClick={() => setCategoria("vagas")}
        >
          💼 Vagas de Tecnologia
        </button>

        <button
          className={categoria === "cursos" ? "ativo" : ""}
          onClick={() => setCategoria("cursos")}
        >
          🎓 Cursos de Capacitação
        </button>
      </div>

      <main className="conteudo">

        <div className="secao-header">
          <h3>{categoria === "vagas" ? "Vagas Disponíveis" : "Cursos Disponíveis"}</h3>
          <span className="badge">{lista.length} disponíveis</span>
        </div>

        <div className="cards">
          {lista.map((item) => (
            <div key={item.id} className="card">

              <span className="card-area">{item.area}</span>
              <h4 className="card-titulo">{item.titulo}</h4>

              {categoria === "vagas" ? (
                <div className="card-info">
                  <span>📍 {item.local}</span>
                  <span className="chip">{item.tipo}</span>
                </div>
              ) : (
                <div className="card-info">
                  <span>⏱ {item.duracao}</span>
                  <span className="chip">{item.nivel}</span>
                </div>
              )}

              <div className="card-botoes">
        
                <button className="btn-ver" onClick={handleAcao}>
                  {categoria === "vagas" ? "Ver Vaga" : "Iniciar Curso"}
                </button>

                <button className="btn-fav" onClick={() => setFavoritos(favoritos + 1)}>
                  ☆
                </button>
              </div>

            </div>
          ))}
        </div>
      </main>
      <footer className="footer">
        <p> 2026 Accenture </p>
        <p>Feito Por Gabriel Brito e Luiza Marinho</p>
      </footer>

    </div>
  );
}

export default App;
