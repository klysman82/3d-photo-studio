import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Box, Check, CircleHelp, ImagePlus, LockKeyhole, Move3d, Rotate3d, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Meu Estúdio 3D · Nova criação" },
    { name: "description", content: "Seu espaço para começar uma criação 3D a partir de uma foto. Sem edição ou geração nesta etapa." },
    { property: "og:title", content: "Meu Estúdio 3D · Nova criação" },
    { property: "og:description", content: "Uma nova dimensão para suas fotos. Comece pelo seu espaço de criação." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [helpOpen, setHelpOpen] = useState(false);
  return (
    <div className="studio-app">
      <header className="studio-header">
        <div className="wordmark">Meu Estúdio <span>3D</span></div>
        <div className="header-center"><span className="status-dot" /> SEU ESPAÇO CRIATIVO</div>
        <button className="help-button" onClick={() => setHelpOpen(!helpOpen)} aria-expanded={helpOpen}><CircleHelp size={17} /> Ajuda</button>
      </header>
      <main className="studio-main">
        <div className="breadcrumb">Estúdio <span>/</span> <strong>Nova criação</strong></div>
        <section className="intro">
          <div className="eyebrow"><Sparkles size={14} /> DA FOTO A UMA NOVA DIMENSÃO</div>
          <h1>Sua foto. <span>Novas possibilidades.</span></h1>
          <p>O primeiro passo para dar profundidade, movimento<br className="desktop-break" /> e uma nova perspectiva às suas imagens.</p>
        </section>
        <section className="creation-layout" aria-label="Área inicial de criação">
          <div className="creation-panel">
            <div className="panel-title"><span className="step-number">01</span><div><h2>Comece com uma foto</h2><p>Toda criação começa com um novo olhar.</p></div><span className="step-label">PRIMEIRO PASSO</span></div>
            <div className="photo-area">
              <div className="upload-symbol"><ImagePlus size={29} strokeWidth={1.4} /><span>+</span></div>
              <h3>Um espaço para sua próxima criação</h3>
              <p>Aqui você poderá adicionar sua foto<br /> e começar a explorar novas possibilidades.</p>
              <button className="start-button" disabled>Adicionar uma foto <ArrowRight size={17} /></button>
              <span className="format-label">JPG, PNG ou WEBP</span>
            </div>
            <div className="privacy-note"><LockKeyhole size={14} /><span>Nenhuma foto será enviada ou alterada nesta etapa.</span></div>
          </div>
          <aside className="possibilities-panel">
            <div className="preview-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="abstract-form"><div className="form-core" /></div><span className="art-spark spark-one" /><span className="art-spark spark-two" /><div className="art-caption"><span className="status-dot" /> EXPLORE OUTRA DIMENSÃO</div></div>
            <div className="possibilities-content"><span className="small-label">O QUE VEM A SEGUIR</span><h2>Além de uma imagem.</h2><p>Um novo jeito de ver e sentir suas fotos.</p>
              <div className="feature"><Box size={19} /><div><h3>Profundidade 3D</h3><p>Uma nova dimensão para sua foto.</p></div></div>
              <div className="feature"><Rotate3d size={19} /><div><h3>Visão 360°</h3><p>Novas perspectivas, de todos os ângulos.</p></div></div>
              <div className="feature"><Move3d size={19} /><div><h3>Imagem em movimento</h3><p>Mais vida para cada detalhe.</p></div></div>
              <span className="coming-label">RECURSOS FUTUROS</span>
            </div>
          </aside>
        </section>
        <div className="stage-notice"><div className="notice-icon"><Check size={17} /></div><div><strong>O começo de algo novo</strong><p>Por enquanto, este é apenas seu espaço inicial. A criação 3D, a visão 360° e o movimento serão próximos passos.</p></div><span className="stage-pill">ETAPA INICIAL</span></div>
        {helpOpen && <section className="help-panel" aria-label="Ajuda"><h2>Como começar?</h2><p>Esta tela apresenta sua futura área de criação. Adicionar fotos, editar e gerar imagens ainda não estão disponíveis. Suas fotos permanecem sem alterações.</p></section>}
        <footer className="studio-footer"><span>Feito para dar espaço à sua imaginação.</span><span>FOTO <span className="footer-separator">→</span> DIMENSÃO <span className="footer-separator">→</span> MOVIMENTO</span></footer>
      </main>
    </div>
  );
}
