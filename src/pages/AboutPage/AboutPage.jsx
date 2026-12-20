import { Link } from "react-router";
import styles from "./AboutPage.module.css";

const PIECE_CREDIT = {
  setName: "Maestro BW piece set",
  author: "Kadagaden",
  sourceUrl: "https://github.com/Kadagaden/chess-pieces",
  modified: false,
};

const BACKEND_REPO_URL = "https://github.com/MortenHelander/ChessBackendAPI"; // TODO

const FEATURES = [
  {
    title: "Live multiplayer",
    text: "Play against other people in real time. Moves appear instantly on both screens.",
  },
  {
    title: "Matchmaking",
    text: "Press Play and get paired with the next player who joins the queue.",
  },
  {
    title: "Daily puzzle",
    text: "A new puzzle every day from Lichess. You get ten tries, and your progress is saved.",
  },
  {
    title: "Stats",
    text: "Follow your wins, losses, MMR and puzzle solve rate over time.",
  },
];

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* ---------- Intro ---------- */}
      <section className={styles.hero}>
        <h1 className={styles.title}>About Chaoss</h1>
        <p className={styles.lead}>
          Chaoss is an online chess platform where you can play live games, solve a new
          puzzle every day and follow your progress over time.
        </p>
      </section>

      {/* ---------- The idea ---------- */}
      <section className={styles.card}>
        <h2>The idea</h2>
        <p>
          The name is a wordplay on <em>chaos</em> and <em>chess</em>. The long-term plan
          is a Mayhem mode, where power-ups and surprises turn classic chess upside down
          and anyone can win.
        </p>
        <p>
          Before the chaos comes the foundation: a fast, reliable game of classic chess
          that works just as well on your phone as on your computer.
        </p>
      </section>

      {/* ---------- Features ---------- */}
      <section className={styles.card}>
        <h2>What you can do</h2>
        <ul className={styles.features}>
          {FEATURES.map((feature) => (
            <li key={feature.title} className={styles.feature}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- How it's built ---------- */}
      <section className={styles.card}>
        <h2>How it's built</h2>
        <p>
          The frontend is built with <strong>React</strong> and <strong>Vite</strong>. The
          backend is a REST API in <strong>Java</strong> with <strong>Javalin</strong>,{" "}
          <strong>JPA/Hibernate</strong> and <strong>PostgreSQL</strong>, and it includes a
          chess engine written from scratch.
        </p>
        <p>
          The server owns all the chess rules. Every move is validated by the engine, and
          the frontend simply shows the position it receives. Live games are kept in sync
          with WebSockets, and simultaneous moves are handled safely with optimistic locking.
        </p>
        <p>
          Want to see the code behind it?{" "}
          <ExternalLink href={BACKEND_REPO_URL}>The backend is on GitHub</ExternalLink>.
        </p>
      </section>

      {/* ---------- Credits ---------- */}
      <section className={styles.card}>
        <h2>Credits</h2>
        <ul className={styles.credits}>
          <li>
            <strong>Chess pieces:</strong> "{PIECE_CREDIT.setName}" by {PIECE_CREDIT.author},
            from <ExternalLink href={PIECE_CREDIT.sourceUrl}>the original source</ExternalLink>,
            licensed under{" "}
            <ExternalLink href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</ExternalLink>.
            {PIECE_CREDIT.modified && " Colors modified."}
          </li>

          <li>
            <strong>Font:</strong>{" "}
            <ExternalLink href="https://fonts.google.com/specimen/Fredoka">Fredoka</ExternalLink>,
            licensed under the SIL Open Font License.
          </li>

          <li>
            <strong>Daily puzzles:</strong> provided by the{" "}
            <ExternalLink href="https://lichess.org/api">Lichess API</ExternalLink>. Lichess
            is a free and open-source chess server.
          </li>
        </ul>
      </section>

      {/* ---------- Author ---------- */}
      <section className={styles.card}>
        <h2>Made by</h2>
        <p>
          <strong>Morten Helander</strong>. Chaoss was built as a 3rd-semester computer
          science project.
        </p>
      </section>

      <Link to="/" className={styles.backLink}>
        Back to the front page
      </Link>
    </div>
  );
}