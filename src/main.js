import "./styles.css";

const fixture = {
  ref: "default branch: main",
  revision: "main-latest",
  message: "This page was built from the repository's default branch.",
};

document.querySelector("#app").innerHTML = `
  <section class="shell">
    <nav>
      <span class="brand"><span class="mark">W</span> Winda Deploy</span>
      <span class="pill">Repository source fixture</span>
    </nav>

    <div class="hero">
      <p class="eyebrow">STATIC SITE · NO DOCKERFILE</p>
      <h1>Repository publishing,<br /><em>made observable.</em></h1>
      <p class="lede">
        A tiny, deterministic Vite site for validating GitHub repository,
        branch, tag, commit, build, and publish behavior.
      </p>

      <div class="status-card">
        <span class="status-dot" aria-hidden="true"></span>
        <div>
          <span class="label">Rendered fixture</span>
          <strong>${fixture.ref}</strong>
          <span>${fixture.message}</span>
        </div>
        <code>${fixture.revision}</code>
      </div>
    </div>

    <div class="grid">
      <article>
        <span>01</span>
        <h2>Repository</h2>
        <p>The app identity comes from a canonical GitHub repository URL.</p>
      </article>
      <article>
        <span>02</span>
        <h2>Immutable revision</h2>
        <p>Branches and tags resolve to a full commit SHA before publishing.</p>
      </article>
      <article>
        <span>03</span>
        <h2>Static output</h2>
        <p><code>npm run build</code> produces a self-contained <code>dist/</code>.</p>
      </article>
    </div>

    <footer>
      <span>StevenGGA/winda-static-repository-demo</span>
      <span id="clock"></span>
    </footer>
  </section>
`;

document.querySelector("#clock").textContent = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeStyle: "short",
}).format(new Date());
