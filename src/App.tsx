import { useEffect, useLayoutEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, Building2, Mail, MessageCircle, User } from 'lucide-react'

const imageRoot = '/images/redesign/'
const phone = '5511943726269'
const email = 'kriskocompany0@gmail.com'
const instagram = 'https://www.instagram.com/kriskoinc/'
const routes = [
  ['inicio', 'Início'],
  ['solucoes', 'Soluções'],
  ['quem-somos', 'Sobre'],
  ['contato', 'Contato'],
] as const

type Page = typeof routes[number][0]

const services = [
  { icon: 'code', title: 'Desenvolvimento de Sites e Plataformas', detail: 'Sites modernos, responsivos e focados em conversão e performance.' },
  { icon: 'layers', title: 'Sistemas Sob Medida', detail: 'Plataformas e sistemas personalizados para a operação do seu negócio.' },
  { icon: 'bolt', title: 'Automação de Processos', detail: 'Integrações e fluxos automáticos que reduzem tempo, custos e erros.' },
  { icon: 'cloud', title: 'Soluções em Nuvem', detail: 'Implantação, configuração e gestão de infraestrutura em cloud.' },
  { icon: 'chip', title: 'Inteligência Artificial', detail: 'Aplicações de IA para ganho de eficiência, análise de dados e novas oportunidades.' },
  { icon: 'shield', title: 'Segurança e Infraestrutura', detail: 'Ambientes estáveis, seguros e escaláveis para o seu negócio operar com tranquilidade.' },
]

const highlights = [
  { icon: 'code', title: <>Desenvolvimento<br />de Software</>, detail: <>Soluções sob medida, robustas<br />e escaláveis para a sua operação.</> },
  { icon: 'layers', title: <>Automação<br />de Processos</>, detail: <>Mais eficiência, agilidade e controle<br />com tecnologia inteligente.</> },
  { icon: 'bars', title: <>Soluções<br />Digitais</>, detail: <>Tecnologia aplicada para<br />crescimento, performance e inovação.</> },
]

const values = [
  { icon: 'people', title: 'Foco no resultado', detail: 'Tecnologia aplicada a objetivos reais de negócio.' },
  { icon: 'layers', title: 'Soluções completas', detail: 'Do planejamento à entrega, com acompanhamento contínuo.' },
  { icon: 'bolt', title: 'Inovação constante', detail: 'Evolução, automação e novas tecnologias no centro do que fazemos.' },
]

const contacts = [
  { icon: 'mail', title: 'E-mail', detail: email, href: 'mailto:' + email },
  { icon: 'whatsapp', title: 'WhatsApp', detail: '+55 (11) 9 4372-6269', href: 'https://wa.me/' + phone },
  { icon: 'pin', title: 'Localização', detail: 'São Paulo — SP', href: 'https://www.google.com/maps/search/?api=1&query=S%C3%A3o%20Paulo%20SP' },
]

function Arrow() {
  return <ArrowUpRight aria-hidden="true" />
}

function Brand() {
  return <a className="kr-brand" href="#/inicio"><img src={imageRoot + 'monogram.webp'} alt="" />KRISKO</a>
}

function Header({ page }: { page: Page }) {
  return <header className="kr-header">
    <Brand />
    <nav aria-label="Navegação principal">{routes.map(([route, label]) =>
      <a key={route} href={'#/' + route} aria-current={page === route ? 'page' : undefined}>{label}</a>
    )}</nav>
    <a className="kr-button" href="#/contato">Fale conosco <Arrow /></a>
  </header>
}

function Icon({ name }: { name: string }) {
  return <span className="kr-icon"><img src={imageRoot + name + '.webp'} alt="" /></span>
}

function Home() {
  return <main className="kr-home">
    <div className="kr-home-art" aria-hidden="true" />
    <section className="kr-intro">
      <p className="kr-eyebrow">KRISKO</p>
      <h1>Tecnologia que<br />transforma<br /><em>negócios.</em></h1>
      <p className="kr-description">Desenvolvemos soluções em software, automação<br className="kr-desktop-break" /> e tecnologia para empresas que buscam eficiência,<br className="kr-desktop-break" /> escala e resultados reais.</p>
      <div className="kr-actions">
        <a className="kr-button" href="#/solucoes">Conheça nossas soluções <Arrow /></a>
        <a className="kr-button kr-outline" href="#/contato">Falar com um especialista</a>
      </div>
    </section>
    <section className="kr-features" aria-label="Serviços">
      {highlights.map(item => <article key={item.icon}><Icon name={item.icon} /><div><h2>{item.title}</h2><p>{item.detail}</p></div></article>)}
    </section>
  </main>
}

function Solutions() {
  return <main className="kr-solutions">
    <div className="kr-solutions-art" aria-hidden="true" />
    <section className="kr-intro">
      <p className="kr-eyebrow">Soluções</p>
      <h1>Soluções completas<br />em <em>tecnologia.</em></h1>
      <p className="kr-description">Desenvolvemos produtos e serviços que digitalizam,<br className="kr-desktop-break" /> automatizam e escalam o seu negócio.</p>
    </section>
    <section className="kr-services" aria-label="Serviços">
      {services.map(item => <a className="kr-card" key={item.icon} href="#/contato">
        <Icon name={item.icon} /><div><h2>{item.icon === 'code' ? <>Desenvolvimento de<br />Sites e Plataformas</> : item.title}</h2><p>{item.detail}</p></div><Arrow />
      </a>)}
    </section>
    <section className="kr-banner">
      <span className="kr-banner-mark"><img src={imageRoot + 'monogram.webp'} alt="" /></span>
      <div><h2>Vamos encontrar a melhor solução para o seu negócio?</h2><p>Fale com o nosso time e descubra como a tecnologia da KRISKO pode te ajudar.</p></div>
      <a className="kr-button" href="#/contato">Fale com um especialista <Arrow /></a>
    </section>
  </main>
}

function About() {
  return <main className="kr-about">
    <div className="kr-about-art" aria-hidden="true" />
    <section className="kr-intro">
      <p className="kr-eyebrow">Sobre a KRISKO</p>
      <h1>Tecnologia, estratégia<br />e <em>execução.</em></h1>
      <p className="kr-description">Somos uma empresa de tecnologia e soluções digitais, focada<br className="kr-desktop-break" /> em transformar ideias em resultados reais por meio de software,<br className="kr-desktop-break" /> automação, dados e inovação.</p>
      <div className="kr-actions">
        <a className="kr-button" href="#/contato">Fale com a nossa equipe <Arrow /></a>
        <a className="kr-button kr-outline" href="#/solucoes">Conheça nossas soluções</a>
      </div>
    </section>
    <section className="kr-features" aria-label="Diferenciais">
      {values.map(item => <article key={item.icon}><Icon name={item.icon} /><div><h2>{item.title}</h2><p>{item.detail}</p></div></article>)}
    </section>
    <section className="kr-mission">
      <img src={imageRoot + 'mission.webp'} alt="Fachada da KRISKO com o monograma iluminado em violeta" />
      <div><p className="kr-eyebrow">Nossa Missão</p><h2>Ajudar empresas a crescer com<br className="kr-desktop-break" /> tecnologia de forma <em>simples, eficiente<br className="kr-desktop-break" /> e escalável.</em></h2></div>
    </section>
  </main>
}

function submitContact(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const message = ['Olá, KRISKO!', 'Nome: ' + data.get('nome'), 'E-mail: ' + data.get('email')]
  const company = String(data.get('empresa') ?? '').trim()
  if (company) message.push('Empresa: ' + company)
  message.push('Mensagem: ' + data.get('mensagem'))
  window.location.assign('https://wa.me/' + phone + '?text=' + encodeURIComponent(message.join('\n')))
}

function Contact() {
  return <>
    <main className="kr-contact">
      <section className="kr-intro">
        <p className="kr-eyebrow">Contato</p>
        <h1>Vamos conversar<br />sobre o seu <em>projeto?</em></h1>
        <p className="kr-description">Entre em contato com a nossa equipe e descubra como<br className="kr-desktop-break" /> podemos ajudar o seu negócio com tecnologia, automação<br className="kr-desktop-break" /> e soluções sob medida.</p>
        <div className="kr-contact-list">{contacts.map(item =>
          <a key={item.icon} className="kr-card" href={item.href}><Icon name={item.icon} /><div><h2>{item.title}</h2><p>{item.detail}</p></div><Arrow /></a>
        )}</div>
      </section>
      <form className="kr-form" onSubmit={submitContact}>
        <h2>Envie uma mensagem</h2>
        <p>Preencha o formulário abaixo e entraremos em contato<br className="kr-desktop-break" /> em breve.</p>
        <div className="kr-form-fields">
          <label><User aria-hidden="true" /><input aria-label="Seu nome" placeholder="Seu nome" name="nome" autoComplete="name" required /></label>
          <label><Mail aria-hidden="true" /><input aria-label="Seu e-mail" placeholder="Seu e-mail" name="email" type="email" autoComplete="email" required /></label>
          <label className="kr-full"><Building2 aria-hidden="true" /><input aria-label="Nome da empresa (opcional)" placeholder="Nome da empresa (opcional)" name="empresa" autoComplete="organization" /></label>
          <label className="kr-full"><MessageCircle aria-hidden="true" /><textarea aria-label="Como podemos te ajudar?" placeholder="Como podemos te ajudar?" name="mensagem" required /></label>
        </div>
        <button className="kr-button" type="submit" title="Abre o WhatsApp com a mensagem preenchida" aria-describedby="contact-channel">Enviar mensagem <Arrow /></button>
        <span className="sr-only" id="contact-channel">Abre o WhatsApp com a mensagem preenchida para você enviar.</span>
      </form>
    </main>
    <footer className="kr-footer">
      <Brand /><p>Tecnologia, automação e soluções digitais<br /> para o seu negócio.</p>
      <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram @kriskoinc"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg></a>
    </footer>
  </>
}

function readPage(): Page {
  const route = window.location.hash.slice(2)
  if (route === 'me-conheca') return 'quem-somos'
  return routes.find(([id]) => id === route)?.[0] ?? 'inicio'
}

export default function App() {
  const [page, setPage] = useState(readPage)
  useEffect(() => {
    const onHashChange = () => setPage(readPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  useLayoutEffect(() => {
    document.title = routes.find(([id]) => id === page)?.[1] + ' | KRISKO'
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])
  const content = { inicio: <Home />, solucoes: <Solutions />, 'quem-somos': <About />, contato: <Contact /> }
  return <div className={'kr-site kr-page-' + page}><Header page={page} />{content[page]}</div>
}
