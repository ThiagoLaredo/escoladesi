import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contato">
      <div className="wrap">
        <div>
          <img className="foot-logo" src="/brand/logo-vertical-branco.png" alt="escola de si" width={120} height={87} />
        </div>
        <nav aria-label="rodapé">
          <h2>a escola</h2>
          <ul>
            <li><Link href="/#capacitacao">capacitação</Link></li>
            <li><Link href="/#pesquisa">pesquisa</Link></li>
            <li><Link href="/#empresas">empresas</Link></li>
            <li><Link href="/#escolaflix">escolaflix</Link></li>
            <li><Link href="/#agenda">agenda</Link></li>
            <li><Link href="/sobre">sobre</Link></li>
            <li><a href="#">por onde começar?</a></li>
          </ul>
        </nav>
        <div>
          <h2>redes</h2>
          <ul>
            <li>
              <a href="https://www.instagram.com/escoladesi_/" rel="noopener noreferrer" target="_blank">
                instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/company/escoladesi/" rel="noopener noreferrer" target="_blank">
                linkedin
              </a>
            </li>
            <li><a href="mailto:ola@escoladesi.com.br">ola@escoladesi.com.br</a></li>
          </ul>
        </div>
        <div>
          <h2 id="news-title">newsletter</h2>
          <form className="news-form" aria-labelledby="news-title">
            <div className="row">
              <label className="sr-only" htmlFor="news-email">
                seu e-mail
              </label>
              <input id="news-email" type="email" placeholder="seu e-mail" autoComplete="email" required />
              <button type="submit">assinar</button>
            </div>
          </form>
        </div>
        <div className="footer-bottom">
          <span>
            escola de si<span className="us">_</span>fazer companhia &gt; fazer campanha
          </span>
          <a href="#">privacidade</a>
        </div>
      </div>
    </footer>
  );
}