import Link from "next/link";

type HeaderSection =
  | "capacitacao"
  | "pesquisa"
  | "empresas"
  | "escolaflix"
  | "agenda"
  | "sobre"
  | "metodologia"
  | "news"
  | "sob-medida";

export default function SiteHeader({ activeSection }: { activeSection?: HeaderSection }) {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" href="/" aria-label="escola de si, início">
          <img src="/brand/logo-horizontal.png" alt="escola de si" width={177} height={30} />
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded="false"
          aria-controls="site-nav"
          aria-label="abrir o menu"
        >
          <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
            <path d="M1 2h24M1 10h24M1 18h24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        </button>

        <nav id="site-nav" className="site-nav" aria-label="principal">
          <Link aria-current={activeSection === "capacitacao" ? "page" : undefined} href="/#capacitacao">capacitação</Link>
          <Link aria-current={activeSection === "pesquisa" ? "page" : undefined} href="/#pesquisa">pesquisa</Link>
          <Link aria-current={activeSection === "empresas" ? "page" : undefined} href="/#empresas">empresas</Link>
          <Link aria-current={activeSection === "escolaflix" ? "page" : undefined} href="/#escolaflix">escolaflix</Link>
          <Link aria-current={activeSection === "agenda" ? "page" : undefined} href="/#agenda">agenda</Link>
          <Link aria-current={activeSection === "sobre" ? "page" : undefined} href="/sobre">sobre</Link>
          <a className="btn" href="#">por onde começar?</a>
        </nav>
      </div>
    </header>
  );
}
