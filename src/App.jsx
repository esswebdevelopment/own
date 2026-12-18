import { useEffect, useState } from "react";
import axios from "axios";

const Logo = () => <span className="logo" role="img" aria-label="Own" />;

const STICKERS = [
  { id: "own_your_day", label: "Own your day", w: 46 },
  { id: "meal_prep", label: "Meal prep", w: 56 },
  { id: "workout_done", label: "Workout done", w: 70 },
  { id: "leg_day", label: "Leg day", w: 48 },
  { id: "morning_routine", label: "Morning routine", w: 76 },
  { id: "water_tracker", label: "Water tracker", w: 66 },
  { id: "weekly_goals", label: "Weekly goals", w: 64 },
  { id: "habit_done", label: "Habit done", w: 58 },
  { id: "7-day_streak", label: "7-day streak", w: 62 },
  { id: "better_than_yesterday", label: "Better than yesterday", w: 46 },
];

const BULA = [
  { k: "Apresentação", open: true, v: ["30 figurinhas em PNG com fundo transparente, cada uma em versão clara e escura (60 arquivos)."] },
  {
    k: "Composição", open: true, v: [
      "Training: workout done, leg day, 3x12, pre-workout, post-workout.",
      "Food: breakfast, meal prep, daily macros, water tracker.",
      "Routine: morning routine, up at 6 AM, habit done, today's focus.",
      "Mindset: Own your day., you vs. you, better than yesterday.",
      "Check-ins: weekly goals, mood check, 7-day streak, day 1 / day 30.",
    ]
  },
  { k: "Excipientes", v: ["Espaço em branco, traço fino e zero poluição visual."] },
  { k: "Indicações", v: ["Para quem leva a rotina a sério e quer Stories com mais identidade."] },
  {
    k: "Posologia", open: true, v: [
      "1. Receba o acesso por e-mail.",
      "2. Copie a figurinha.",
      "3. Cole no Story e arraste.",
      "Frequência: diária. Duração: indeterminada.",
    ]
  },
  // Só deixe esta linha depois de testar os dois fluxos (iPhone e Android)
  { k: "Compatibilidade", v: ["iPhone e Android."] },
  { k: "Efeitos esperados", v: ["Stories mais organizados e mais a sua cara."] },
  { k: "Contraindicações", v: ["Uso pessoal. Proibida a revenda e o compartilhamento do pack."] },
  { k: "Garantia", v: ["7 dias. Se não for para você, devolvemos o valor."] },
];

function Studio() {
  const [on, setOn] = useState(["own_your_day", "meal_prep"]);
  const toggle = (id) =>
    setOn((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id].slice(-4)));

  return (
    <div className="studio">
      <div className="phone">
        <div className="story">
          <i className="island" />
          {on.map((id, i) => {
            const s = STICKERS.find((x) => x.id === id);
            return (
              <img
                key={id}
                className={`stk p${i}`}
                src={`/stickers/${id}.png`}
                alt={s.label}
                style={{ width: `${s.w}%` }}
              />
            );
          })}
        </div>
      </div>
      <p>Toque para montar seu story</p>
      <div className="tray">
        {STICKERS.map((s) => (
          <button key={s.id} aria-pressed={on.includes(s.id)} onClick={() => toggle(s.id)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function Bula() {
  const [full, setFull] = useState(false);
  const rows = BULA.filter((r) => full || r.open);

  return (
    <section className="wrap bula" aria-labelledby="bula-title">
      <div className="bula-box">
        <h2 id="bula-title" className="bula-title"><Logo /><span>· Figurinhas minimalistas para Stories</span></h2>
        <dl>
          {rows.map((r) => (
            <div className="bula-row" key={r.k}>
              <dt className="bula-k">{r.k}</dt>
              <dd className="bula-v">
                {r.v.map((t) => <p key={t}>{t}</p>)}
              </dd>
            </div>
          ))}
        </dl>
        <button className="bula-more" aria-expanded={full} onClick={() => setFull((f) => !f)}>
          {full ? "Fechar bula −" : "Ler bula completa +"}
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  const load = (signal) => {
    setError(false);
    axios.get(`${import.meta.env.BASE_URL}data/content.json`, { signal, timeout: 8000 })
      .then((r) => setData(r.data))
      .catch((e) => !axios.isCancel(e) && setError(true));
  };
  useEffect(() => {
    const c = new AbortController();
    load(c.signal);
    return () => c.abort();
  }, []);

  if (error) return <div className="state">Não foi possível carregar a página.<button className="btn" onClick={() => load()}>Tentar de novo</button></div>;
  if (!data) return <div className="state">Carregando…</div>;

  return (
    <>
      <nav>
        <div className="wrap">
          <Logo />
        </div>
      </nav>

      <header className="wrap center">
        <h1>"Own your day"<br></br> Seu treino merece um bom story</h1>
        <Studio />
      </header>

      <Bula />

      <section className="wrap bento">
        {data.benefits.map((b) => (
          <article key={b.t} className={b.c}><h3>{b.t}</h3><p>{b.d}</p></article>
        ))}
      </section>

      <section id="planos" className="wrap center">
        <h2>Escolha o seu ritmo</h2>
        <div className="plans">
          {data.plans.map((p) => (
            <article key={p.name} className={p.best ? "ink" : "white"}>
              {p.badge && <span className="badge">{p.badge}</span>}
              <h3>{p.name}</h3>
              <strong>{p.price}</strong>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="btn" href={p.url}>{p.cta}</a>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="wrap faq">
        <h2>Perguntas frequentes</h2>
        {data.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <section className="wrap gallery">
        <div className="gallery-head">
          <div>
            <h2>Instagram</h2>
            <p className="lead">be inspired</p>
          </div>
          <a className="btn" href="https://www.instagram.com/ownyourroutine/" target="_blank" rel="noreferrer">
            @ownyourroutine
          </a>
        </div>

        <div className="gallery-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div
              key={n}
              role="img"
              aria-label={`Foto de treino ${n}`}
              style={{ backgroundImage: `url(/gallery/${n}.png)` }} />))}
        </div>
      </section>

      <footer><Logo /><p>Own your day</p><small>© {new Date().getFullYear()} Own. Todos os direitos reservados.<br />financial email: esscorpcontact@gmail.com</small></footer>
    </>
  );
}