import Link from 'next/link';
import type { Metadata } from 'next';
import { educationBundles, educationProducts } from '@/lib/education';
import '../home.css';
import './pro.css';

export const metadata: Metadata = {
  title: 're:project PRO — для дизайнеров и архитекторов',
  description: 'Шаблоны техпроекта, рабочие системы, курсы и программа «Вход в профессию» из реальной практики архитектора-дизайнера.',
};

const TG = 'https://t.me/reprojectarh';
const MAIL = (subject: string) => `mailto:hello@reproject.ru?subject=${encodeURIComponent(subject)}`;

const featured = ['project-start', 'project-workflow', 'author-supervision', 'private-house'];

const courses = [
  { num: '01', title: 'Техпроект частного дома от и до', text: 'Как собрать комплект чертежей: планы, развёртки, узлы, спецификации – на примере реального дома.' },
  { num: '02', title: 'Электрика и свет в техпроекте', text: 'Сценарии света, привязки розеток и выключателей, тёплые полы, подсчёт спецификаций.' },
  { num: '03', title: 'Планировки деревянных домов', text: 'Как работать с брусом и каркасом: лестницы, санузлы, хранение, ошибки в метрах.' },
];

const modules = [
  { num: '01', title: 'Клиенты и позиционирование', text: 'Кого вести, первый созвон, бриф.' },
  { num: '02', title: 'Цена и продажа', text: 'Калькуляция, КП, этапы оплаты.' },
  { num: '03', title: 'Старт проекта и Archicad', text: 'Исходные данные, шаблон, версии.' },
  { num: '04', title: 'Техпроект', text: 'Планы, электрика, узлы, спецификации.' },
  { num: '05', title: 'Комплектация и бюджет', text: 'Позиции, статусы, замены.' },
  { num: '06', title: 'Надзор и частный дом', text: 'Стройка по этапам, ИТН, сдача.' },
];

const rub = (v: string) => Number(v.replace(/\D/g, '')) || 0;
const fmt = (n: number) => `${n.toLocaleString('ru-RU').replace(/ /g, ' ')} ₽`;

function Arrow() {
  return <span className="xArrow" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M4.5 11.5l7-7M5.5 4.5h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
}

export default function ProPage() {
  const tools = featured.map((s) => educationProducts.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const prices = educationProducts.map((p) => rub(p.price));
  const priceRange = `${fmt(Math.min(...prices)).replace(' ₽', '')}–${fmt(Math.max(...prices))}`;

  return <div className="xPage pPage">
    <header className="pTop">
      <Link href="/" className="xBrand"><span className="xMark" aria-hidden="true"><i/><i/><i/><i/></span>re:project<span className="pBadge">PRO</span></Link>
      <nav className="pNav" aria-label="Разделы PRO">
        <a href="#tools">Инструменты</a><a href="#courses">Курсы</a><a href="#start">Вход в профессию</a><a href="#review">Разбор проекта</a>
      </nav>
      <div className="pTopRight">
        <Link href="/" className="pBack">← Для заказчиков</Link>
        <Link href="/account" className="xPill xPillLight">Мои материалы</Link>
      </div>
    </header>

    <main>
      <section className="pHero">
        <div className="pHeroMain">
          <span className="pEyebrow">RE:PROJECT PRO · ДЛЯ ДИЗАЙНЕРОВ И АРХИТЕКТОРОВ</span>
          <h1>Работайте <b>как практик</b> – с первого проекта</h1>
          <p className="pLead">Шаблоны техпроекта, рабочие таблицы, курсы и программа входа в профессию. Всё собрано из реальных проектов частных домов и интерьеров – без теории ради теории.</p>
          <div className="pBtns">
            <a href="#lead" className="xPill xPillLight">Бесплатный чек-лист</a>
            <a href="#tools" className="xPill xPillGhost">Смотреть каталог</a>
          </div>
          <div className="pStats">
            <div><b>8</b><span>лет практики</span></div>
            <div><b>{educationProducts.length}</b><span>рабочих материалов</span></div>
            <div><b>5+</b><span>домов построено по re:project 1</span></div>
          </div>
        </div>
        <div className="pAuthor">
          <img src="/author.jpg" alt="Автор re:project" />
          <div>
            <small>АВТОР</small>
            <strong>Архитектор-дизайнер с 2018 года</strong>
            <p>Каркас, клеёный брус, керамика. Техпроекты частных домов и интерьеры.</p>
          </div>
        </div>
      </section>

      <section className="pSection pFirst">
        <div className="pHead"><div><span className="xIdx">(01)</span><span className="xLabel">Путь в профессии</span></div><h2>Начните с малого – <b>дорастите до своей системы</b></h2></div>
        <div className="pSteps">
          <a href="#lead" className="pCard"><div className="pCardTop"><small>ШАГ 0</small><span className="pTag">0 ₽</span></div><h3>Чек-лист ошибок в техпроекте дома</h3><p>В обмен на подписку на Telegram-канал.</p></a>
          <a href="#tools" className="pCard"><div className="pCardTop"><small>ШАГ 1</small><span className="pTag">{priceRange}</span></div><h3>Инструменты и шаблоны</h3><p>Купили – скачали – применили в своём проекте.</p></a>
          <a href="#courses" className="pCard"><div className="pCardTop"><small>ШАГ 2</small><span className="pTag">Скоро</span></div><h3>Курсы в записи</h3><p>Техпроект, электрика, планировки – в своём темпе.</p></a>
          <a href="#start" className="pCard pCardLight"><div className="pCardTop"><small>ШАГ 3</small><span className="pTag">Лист ожидания</span></div><h3>Вход в профессию</h3><p>Поток с проверкой заданий и разбором ваших проектов.</p></a>
        </div>
      </section>

      <section id="tools" className="pSection">
        <div className="pHead"><div><span className="xIdx">(02)</span><span className="xLabel">Инструменты</span></div><h2>Шаблоны, которые <b>работают в проекте</b></h2></div>
        <div className="pGrid">{tools.map((t) => <Link key={t.slug} href={`/education/${t.slug}`} className="pCard pTool">
          <div className="pCardTop"><small>{t.num} · {t.category}</small><span className="pTag">{t.price}</span></div>
          <h3>{t.title}</h3><p>{t.short}</p>
          <div className="pToolFoot"><span>{t.format}</span><b>Открыть <Arrow/></b></div>
        </Link>)}</div>
        <div className="pGrid pSets">{educationBundles.map((b) => {
          const sum = b.included.reduce((a, id) => a + rub(educationProducts.find((p) => p.slug === id)?.price || ''), 0);
          return <Link key={b.slug} href={`/education/${b.slug}`} className="pSet">
            <small>НАБОР {b.num}</small><h3>{b.title}</h3><p>{b.description}</p>
            <div className="pSetPrice"><b>{b.price}</b>{sum > rub(b.price) && <s>{fmt(sum)}</s>}</div>
          </Link>;
        })}</div>
        <div className="xBtnRow pMoreRow"><Link href="/education" className="xPill xPillGhost">Все {educationProducts.length} материалов</Link><Link href="/education" className="xCircle" aria-label="Все материалы"><Arrow/></Link></div>
      </section>

      <section id="courses" className="pSection">
        <div className="pHead"><div><span className="xIdx">(03)</span><span className="xLabel">Курсы</span></div><h2>Курсы в записи <b>на реальных объектах</b></h2></div>
        <div className="pCourses">
          <div className="pCourseHero">
            <img src="/projects/re-project-2/exterior.png" alt="Дом re:project" />
            <div className="pGlass"><small>ФЛАГМАН · СКОРО</small><strong>Техпроект частного дома от и до</strong></div>
          </div>
          <div className="pCourseList">{courses.map((c) => <div key={c.num} className="pCourse">
            <span className="pCourseNum">{c.num}</span>
            <div><h3>{c.title}</h3><p>{c.text}</p></div>
            <span className="pTag">Скоро</span>
            <a href={MAIL(`Курс: ${c.title}`)} className="xPill xPillLight">Узнать о старте</a>
          </div>)}</div>
        </div>
      </section>

      <section id="start" className="pStart">
        <div className="pStartMain">
          <span className="pEyebrow">(04) · ПОТОК С ОБРАТНОЙ СВЯЗЬЮ</span>
          <h2>Вход <b>в профессию</b></h2>
          <p>Программа для тех, кто начинает или переходит из смежной сферы: от первого клиента до сданного техпроекта. Проверка заданий и разбор ваших работ.</p>
          <div className="xBtnRow"><a href={MAIL('Лист ожидания: Вход в профессию')} className="xPill xPillLight">Записаться в лист ожидания</a><a href={MAIL('Лист ожидания: Вход в профессию')} className="xCircle" aria-label="Записаться в лист ожидания"><Arrow/></a></div>
          <small className="pNote">Дату старта и количество мест сообщу участникам листа ожидания.</small>
        </div>
        <ol className="pModules">{modules.map((m) => <li key={m.num}><span>{m.num}</span><div><b>{m.title}</b><p>{m.text}</p></div></li>)}</ol>
      </section>

      <section id="review" className="pSection pDuo">
        <div className="pCard pBig">
          <small>(05) · ИНДИВИДУАЛЬНО</small>
          <h3>Разбор вашего проекта</h3>
          <p>Смотрю планировку, техпроект или рабочую документацию и даю письменные правки с привязками и замечаниями.</p>
          <div className="pBigFoot"><b>Стоимость – по запросу</b><a href={MAIL('Разбор проекта')} className="xPill xPillLight">Записаться</a></div>
        </div>
        <div id="lead" className="pCard pBig pOutline">
          <small>БЕСПЛАТНО</small>
          <h3>Чек-лист: ошибки в техпроекте частного дома</h3>
          <p>В Telegram-канале re:project – вместе с полезными постами для дизайнеров.</p>
          <div className="pBigFoot"><a href={TG} target="_blank" rel="noreferrer" className="xPill xPillGhost">Получить в Telegram</a></div>
        </div>
      </section>
    </main>

    <footer className="xFooter">
      <div><b>re:project PRO</b><p>Материалы и обучение для дизайнеров и архитекторов</p></div>
      <div><small>Направления</small><Link href="/">Для заказчиков</Link><Link href="/pro">re:project PRO</Link></div>
      <div><small>Контакты</small><a href="mailto:hello@reproject.ru">hello@reproject.ru</a><a href={TG} target="_blank" rel="noreferrer">Telegram-канал</a></div>
      <div><small>Юридическое</small><a href="/legal/contract">Договор оказания услуг</a><a href="/legal">Политика обработки данных</a></div>
      <p className="xCopy">© 2026 re:project</p>
    </footer>
  </div>;
}
