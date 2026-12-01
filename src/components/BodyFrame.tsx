import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site-data";

const lessons = [
  { title: "Дыхание и мышцы кора", text: "Разберём, как диафрагма участвует в дыхании и как почувствовать глубокие мышцы живота.", photo: "breathing" },
  { title: "Таз и опора", text: "Поработаем с мышцами тазового дна, подвижностью тазобедренных суставов и включением ягодиц.", photo: "hips" },
  { title: "Осанка и лопатки", text: "Уделим внимание грудным мышцам и движению лопаток. Проследим, как их положение меняет осанку.", photo: "shoulders" },
];
export const courseHead = () => ({
  meta: [
    { title: "Body Frame — онлайн-курс Александры Марченко" },
    { name: "description", content: "Три урока Александры Марченко для самостоятельной практики. Дыхание и кор, тазовые суставы и осанка. Две недели обратной связи." },
    { property: "og:image", content: "https://alexandramarchenko.pro/body-frame/cover.webp" },
  ],
  links: [{ rel: "canonical", href: "https://alexandramarchenko.pro/courses" }],
});
export function BodyFrame({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  const enrollment = SITE.telegramUrl + "?text=" + encodeURIComponent("Александра, здравствуйте! Хочу записаться на Body Frame. Как оплатить курс и получить уроки?");
  return <section id="body-frame" className="bf-section">
    <div className="container-x">
      <div className="bf-cover">
        <div className="bf-copy">
          <p className="bf-kicker">Авторский курс Александры Марченко</p>
          <Heading>Body Frame</Heading>
          <p className="bf-intro">Практика для осанки, дыхания и движения.</p>
          <p>Три видеоурока, которые можно проходить дома в своём темпе. В течение двух недель вы можете задавать мне вопросы по технике.</p>
          <div className="bf-offer"><strong>5 900 ₽</strong><span>3 урока · 2 недели обратной связи</span></div>
          {full ? <a href={enrollment} target="_blank" rel="noreferrer" className="bf-action">Запросить ссылку на оплату <ArrowRight size={17} /></a>
            : <Link to="/courses" className="bf-action">Посмотреть курс <ArrowRight size={17} /></Link>}
        </div>
        <img className="bf-cover-photo" src="/body-frame/cover.webp" alt="Александра Марченко демонстрирует прогиб сидя" decoding="async" loading={full ? "eager" : "lazy"} />
      </div>
      {full && <div className="bf-syllabus"><h2>Программа курса</h2><ol>{lessons.map((lesson, i) => <li key={lesson.photo}>
        <img src={'/body-frame/' + lesson.photo + '.webp'} alt="" loading="lazy" />
        <p className="bf-kicker">Урок {i + 1}</p><h3>{lesson.title}</h3><p>{lesson.text}</p>
      </li>)}</ol><a className="bf-action" href={enrollment} target="_blank" rel="noreferrer">Написать Александре <ArrowRight size={17} /></a></div>}
    </div>
  </section>;
}
