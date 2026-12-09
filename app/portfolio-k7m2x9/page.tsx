import type { Metadata } from 'next';
import { portfolioCases, portfolioOwner } from '@/lib/portfolio';
import '../home.css';
import './portfolio.css';

// Скрытая страница: нет ссылок с сайта, запрещена индексация.
export const metadata: Metadata = {
  title: `${portfolioOwner.name} – портфолио`,
  description: 'Портфолио архитектора-проектировщика: рабочая документация, планировки, ЭОМ, отделка, узлы.',
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function PortfolioPage() {
  const o = portfolioOwner;
  return <div className="xPage fPage">
    <header className="fTop">
      <span className="fName">{o.name}</span>
      <nav className="fNav" aria-label="Разделы портфолио">
        <a href="#about">Обо мне</a><a href="#cases">Проекты</a>
      </nav>
    </header>

    <main>
      <section id="about" className="fHero">
        <div className="fHeroMain">
          <div className="fHeroTop">
            <div className="fHeroText">
              <span className="fEyebrow">ПОРТФОЛИО · {o.role.toUpperCase()}</span>
              <h1>{o.name}</h1>
              <p className="fLead">{o.summary}</p>
            </div>
            <img className="fAvatar" src="/author.jpg" alt={o.name} />
          </div>
          <div className="fFacts">{o.facts.map((f) => <div key={f.label} className="fFact"><img src={f.img} alt="" loading="lazy" /><b>{f.value}</b><span>{f.label}</span></div>)}</div>
        </div>
        <div className="fSkills">
          <small>ЧТО ДЕЛАЮ</small>
          <ul>{o.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          <small className="fProgTitle">ПРОГРАММЫ</small>
          <div className="fProgs">{o.programs.map((p) => <span key={p}>{p}</span>)}</div>
        </div>
      </section>

      <section id="cases" className="fCases">
        <div className="fHead"><span className="xIdx">(01)</span><h2>Проекты <b>и рабочая документация</b></h2></div>
        <ol className="fIndex">{portfolioCases.map((c) => <li key={c.id}><a href={`#${c.id}`}><span>{c.num}</span>{c.title}<em>{c.section}</em></a></li>)}</ol>

        {portfolioCases.map((c) => <article key={c.id} id={c.id} className="fCase">
          <div className="fCaseInfo">
            <span className="fNum">{c.num} · {c.section}</span>
            <h3>{c.title}</h3>
            <dl>
              <div><dt>Объект</dt><dd>{c.object}</dd></div>
              <div><dt>Роль</dt><dd>{c.role}</dd></div>
            </dl>
            <ul className="fScope">{c.scope.map((s) => <li key={s}>{s}</li>)}</ul>
            {c.note && <p className="fNote">{c.note}</p>}
          </div>
          {c.sheets.length > 0
            ? <div className={c.photos ? "fSheets fPhotos" : "fSheets"}>{c.sheets.map((s) => <a key={s.src} href={s.src} target="_blank" rel="noreferrer" className="fSheet">
                <img src={s.src} alt={s.caption} loading="lazy" />
                <span>{s.caption}</span>
              </a>)}</div>
            : <div className="fEmpty">Листы этого раздела добавляются</div>}
        </article>)}
      </section>
    </main>

    <footer className="fFoot">
      <p>Все проекты показаны анонимно: данные заказчиков, адреса и шифры объектов скрыты.</p>
      <p>Контакты – в резюме на HeadHunter.</p>
    </footer>
  </div>;
}
