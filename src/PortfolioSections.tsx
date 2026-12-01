import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

const whatsapp = 'https://wa.me/5511943726269?text=' + encodeURIComponent('Olá, KRISKO! Gostaria de conversar sobre automações, presença digital ou um site para minha empresa.')

function ContactLink({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <a className={`action-button ${className}`} href={whatsapp} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight className="ui-icon" size={18} aria-hidden="true" focusable="false" /></a>
}

const concepts = [
  { id: 'restaurante', category: 'Restaurante', name: 'Restaurante Sabor da Casa', description: 'Gastronomia em destaque, com espaço para o cardápio e reservas.', alt: 'Conceito de site para restaurante em tons escuros e creme, com fotografia de prato e apresentação do cardápio.' },
  { id: 'academia', category: 'Academia', name: 'Pulso', description: 'Uma apresentação de impacto para modalidades, estrutura e aulas experimentais.', alt: 'Conceito de site para academia em preto e laranja, com treino em destaque e cartões de modalidades.' },
  { id: 'padaria', category: 'Padaria', name: 'Padaria Bom Pão', description: 'Um visual acolhedor para apresentar produtos artesanais e receber encomendas.', alt: 'Conceito de site para padaria em tons quentes, com pães artesanais, croissants e café.' },
  { id: 'studio', category: 'Studio de pilates', name: 'Eixo', description: 'Leveza e clareza para apresentar o espaço, as aulas e o atendimento.', alt: 'Conceito de site para studio de pilates, com tons claros, verde e fotografia de uma aula.' },
  { id: 'pousada', category: 'Pousada', name: 'Maré Mansa', description: 'Paisagens e acomodações que convidam a conhecer o lugar e consultar uma estadia.', alt: 'Conceito de site para pousada com piscina à beira-mar e imagens de acomodações.' },
  { id: 'festas', category: 'Festas e eventos', name: 'Aura Celebrações', description: 'Uma apresentação elegante para espaços, celebrações e pedidos de proposta.', alt: 'Conceito de site para festas e eventos, com decoração noturna, flores e detalhes em rosa.' },
]

export function Projects() {
  const [showAll, setShowAll] = useState(false)
  return <section id="projetos" aria-labelledby="projects-title" className="projects mx-auto max-w-7xl px-6 lg:px-12">
    <div className="projects-heading concept-heading">
      <div><p className="eyebrow">IDEIAS QUE GANHAM FORMA</p><h2 id="projects-title">Qual dessas ideias<br/>combina com você?<span>.</span></h2></div>
      <p>Um restaurante precisa abrir o apetite. Um studio, transmitir cuidado. Cada negócio pede um jeito próprio de se apresentar.</p>
    </div>
    <p className="concept-note">Propostas demonstrativas com marcas fictícias. Referências de estilo para imaginar seu projeto.</p>
    <div className="concept-grid" id="concept-gallery">
      {(showAll ? concepts : concepts.slice(0, 3)).map((concept, index) => <article className={`concept-card${index > 2 ? ' concept-added' : ''}`} key={concept.id}>
        <a className="concept-preview" href={`/projects/concepts/${concept.id}.png`} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar conceito de ${concept.category.toLowerCase()}, abre em nova aba`}>
          <img src={`/projects/concepts/${concept.id}.png`} alt={concept.alt} width="1536" height="1024" loading="lazy" decoding="async" />
          <span className="concept-zoom">Ampliar conceito <ArrowUpRight className="ui-icon" size={16} aria-hidden="true" focusable="false" /></span>
        </a>
        <div className="concept-body"><span className="project-number" aria-hidden="true">0{index + 1}</span><div className="concept-meta"><span>{concept.category}</span><span>CONCEITO VISUAL</span></div><h3>{concept.name}</h3><p>{concept.description}</p><ContactLink className="project-cta">Quero uma proposta nesse estilo</ContactLink></div>
      </article>)}
    </div>
    <button className="more-projects action-button" type="button" aria-expanded={showAll} aria-controls="concept-gallery" onClick={() => { setShowAll(!showAll); if (showAll) requestAnimationFrame(() => document.getElementById('projetos')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })) }}>{showAll ? 'Mostrar menos ideias' : 'Ver mais 3 ideias de sites'} <ArrowDown size={16} aria-hidden="true"/></button>
  </section>
}
export function Process() {
  const steps = [
    { number: '01', title: 'Conversa inicial', text: 'Você conta seus objetivos. Entendemos suas rotinas, seus canais digitais e o que sua empresa precisa melhorar.' },
    { number: '02', title: 'Orçamento personalizado', text: 'Você recebe o escopo, o valor e o prazo previsto. Combinamos tudo antes de começar.' },
    { number: '03', title: 'Desenvolvimento', text: 'Desenvolvemos a solução e apresentamos o projeto para você participar dos testes e ajustes combinados.' },
    { number: '04', title: 'Entrega', text: 'Após sua aprovação, preparamos a entrega, a implantação e as orientações de uso, conforme a proposta.' },
  ]
  return <section id="como-funciona" aria-labelledby="process-title" className="process mx-auto max-w-7xl px-6 lg:px-12">
    <div className="projects-heading"><div><p className="eyebrow">DA PRIMEIRA CONVERSA À ENTREGA</p><h2 id="process-title">Como funciona<span>.</span></h2></div><p>Um processo claro, com cada etapa alinhada com você.</p></div>
    <ol className="process-steps">{steps.map(step => <li key={step.number}><span className="process-number" aria-hidden="true">{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
  </section>
}
