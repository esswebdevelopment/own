import { useEffect, useState } from "react";
import axios from "axios";

const Logo = () => <span className="logo" role="img" aria-label="Own" />;

function Studio({ stickers }) {
  const [on, setOn] = useState(stickers.slice(0, 3));
  const toggle = (s) =>
    setOn((l) => (l.includes(s) ? l.filter((x) => x !== s) : [...l, s].slice(-4)));
  return (
    <div className="studio">
      <div className="phone">
        <div className="story">
          <i className="island" />
          {on.map((s, i) => <b key={s} className={`stk p${i}`}>{s}</b>)}
        </div>
      </div>
      <p>Toque para montar seu story</p>
      <div className="tray">
        {stickers.map((s) => (
          <button key={s} aria-pressed={on.includes(s)} onClick={() => toggle(s)}>{s}</button>
        ))}
      </div>
    </div>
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
        {/* <a className="btn" href="#planos">Quero minhas figurinhas</a> */}
        <Studio stickers={data.stickers} />
      </header>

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
              <h3>{p.name}</h3>
              <strong>{p.price}</strong>
              <small>pagamento único</small>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className="btn" href={p.url}>Comprar {p.name}</a>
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
            <p className="lead">At your own pace.</p>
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