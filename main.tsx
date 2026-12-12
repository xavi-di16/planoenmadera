import { useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Heart,
  Plus,
  Menu,
  X,
  Truck,
  Copy,
} from "lucide-react";
import "@fontsource-variable/dm-sans";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";

const ig = "https://www.instagram.com/planoenmadera/";
const products = [
  { name: "Mesa de comedor", group: "Mesas", photo: 160457, pos: "50% 75%" },
  { name: "Mesa ratona", group: "Mesas", photo: 160021, pos: "center" },
  { name: "Vitrina", group: "Guardado", photo: 159542, pos: "center" },
  {
    name: "Respaldo de cama",
    group: "Dormitorio",
    photo: 161587,
    pos: "center",
  },
  { name: "Banqueta", group: "Asientos", photo: 150360, pos: "center" },
  { name: "Mesa rectangular", group: "Mesas", photo: 161780, pos: "center" },
];
const slides = [1, 0, 3];
const src = (id: number) => "/" + products[id].photo + ".jpg";

function Brand() {
  return (
    <a className="brand" href="#inicio">
      <svg
        width="46"
        height="46"
        viewBox="0 0 50 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            transform={`translate(24 26) rotate(${i * 11}) scale(${1 - i * 0.16})`}
            d="M-21 2 Q-23 -12 -10 -20 Q2 -27 13 -18 Q24 -11 22 3 Q21 16 8 20 Q-4 25 -14 17 Q-21 12 -21 2Z"
          />
        ))}
      </svg>
      Plano en Madera
    </a>
  );
}

function App() {
  const [slide, setSlide] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [fav, setFav] = useState<number[]>(() =>
    JSON.parse(localStorage.getItem("pem-fav") || "[]"),
  );
  const [menu, setMenu] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<"saved" | "quote">("quote");
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState("Copiar mensaje");
  const current = slides[slide];
  function quote(ids: number[] = []) {
    setPanel("quote");
    setMessage(
      "¡Hola, Plano en Madera! Quisiera consultar precio y plazo de entrega para " +
        (ids.length
          ? ids.map((i) => products[i].name).join(", ")
          : "un mueble a medida") +
        ".",
    );
    setCopy("Copiar mensaje");
    modal.current?.showModal();
  }
  function toggle(id: number) {
    const next = fav.includes(id) ? fav.filter((x) => x !== id) : [...fav, id];
    localStorage.setItem("pem-fav", JSON.stringify(next));
    setFav(next);
  }
  return (
    <>
      <header id="inicio">
        <Brand />
        <nav className={menu ? "open" : ""} onClick={() => setMenu(false)}>
          <a href="#inicio">Inicio</a>
          <a href="#coleccion">Colección</a>
          <a href="#medida">A medida</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="actions">
          <button
            className="saved"
            aria-label="Favoritos"
            onClick={() => {
              setPanel("saved");
              modal.current?.showModal();
            }}
          >
            <Heart />
            {fav.length || ""}
          </button>
          <button className="pill dark" onClick={() => quote()}>
            Pedir presupuesto <ArrowUpRight />
          </button>
          <button
            className="mobile"
            aria-label="Menú"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="hero">
          <img
            key={current}
            className="scene"
            style={{ objectPosition: products[current].pos }}
            src={src(current)}
            alt={products[current].name}
          />
          <div className="intro">
            <small>Muebles de madera</small>
            <h1>
              Muebles que
              <br />
              <em>hacen hogar.</em>
            </h1>
            <p>
              Diseños a medida en Saldán, Córdoba.
              <br />
              Pensados para tu espacio y tu forma de vivir.
            </p>
            <a className="pill light" href="#coleccion">
              Explorar colección <ArrowRight />
            </a>
          </div>
          <button
            className={"point p" + slide}
            onClick={() => quote([current])}
          >
            <span>
              <Plus />
            </span>
            {products[current].name}
          </button>
          <div className="base">
            <button
              aria-label="Anterior"
              onClick={() => setSlide((slide + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Siguiente"
              onClick={() => setSlide((slide + 1) % 3)}
            >
              <ArrowRight />
            </button>
            <b>0{slide + 1}</b>
            <i
              style={{
                background: `linear-gradient(to right,white ${((slide + 1) * 100) / 3}%,#fff5 0)`,
              }}
            />
            03
            <aside>
              <Truck /> Envíos a todo Córdoba
            </aside>
          </div>
        </section>
        <section id="coleccion">
          <div className="heading">
            <h2>
              Nuestra <em>colección</em>
            </h2>
            <div className="filters">
              {["Todos", ...new Set(products.map((p) => p.group))].map((g) => (
                <button
                  key={g}
                  aria-pressed={filter === g}
                  onClick={() => setFilter(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div className="grid">
            {products.map(
              (p, i) =>
                (filter === "Todos" || filter === p.group) && (
                  <article key={i}>
                    <button className="product" onClick={() => quote([i])}>
                      <img
                        loading="lazy"
                        src={src(i)}
                        style={{ objectPosition: p.pos }}
                        alt=""
                      />
                      {p.name}
                      <ArrowUpRight />
                    </button>
                    <button
                      className="like"
                      aria-label={"Guardar " + p.name}
                      aria-pressed={fav.includes(i)}
                      onClick={() => toggle(i)}
                    >
                      <Heart fill={fav.includes(i) ? "currentColor" : "none"} />
                    </button>
                  </article>
                ),
            )}
          </div>
        </section>
        <section id="medida">
          <small>Diseño a medida</small>
          <h2>
            Del plano <em>a tu casa</em>
          </h2>
          <p>
            Contanos qué mueble imaginás, cuánto espacio tenés y en qué
            localidad estás.
          </p>
          <button className="pill dark" onClick={() => quote()}>
            Pedir presupuesto <ArrowUpRight />
          </button>
        </section>
      </main>
      <footer id="contacto">
        <Brand />
        <span>Saldán, Córdoba · Argentina</span>
        <a href={ig} target="_blank" rel="noreferrer">
          @planoenmadera ↗
        </a>
      </footer>
      <dialog
        ref={modal}
        aria-label={panel === "saved" ? "Favoritos" : "Presupuesto"}
      >
        <button
          className="close"
          aria-label="Cerrar"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        {panel === "saved" ? (
          <>
            <h2>Favoritos</h2>
            {fav.map((i) => (
              <div className="row" key={i}>
                <img src={src(i)} alt="" />
                {products[i].name}
                <button aria-label="Quitar" onClick={() => toggle(i)}>
                  <X />
                </button>
              </div>
            ))}
            {fav.length ? (
              <button className="pill dark" onClick={() => quote(fav)}>
                Consultar selección <ArrowRight />
              </button>
            ) : (
              <p>
                Tocá el corazón en la colección para guardar tus muebles
                preferidos.
              </p>
            )}
          </>
        ) : (
          <>
            <h2>Tu presupuesto</h2>
            <p>
              Sumá las medidas y tu localidad. Copiá el mensaje y pegalo en el
              chat de Instagram.
            </p>
            <textarea
              aria-label="Consulta"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setCopy("Copiar mensaje");
              }}
            />
            <button
              className="pill"
              disabled={!message.trim()}
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(message);
                  setCopy("Mensaje copiado");
                } catch {
                  modal.current?.querySelector("textarea")?.select();
                  setCopy("Copiá el texto seleccionado");
                }
              }}
            >
              <Copy />
              {copy}
            </button>
            <a className="pill dark" href={ig} target="_blank" rel="noreferrer">
              Abrir Instagram <ArrowUpRight />
            </a>
          </>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
