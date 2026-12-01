import { useCallback, useState } from "react";
import { playChime } from "../audio";
import type { Level, VisualState } from "../types";
import { ChatPanel } from "./ChatPanel";

type Props = {
  level: Level;
  done: boolean;
  sound: boolean;
  hasNext: boolean;
  onBack: () => void;
  onComplete: () => void;
  onNext: () => void;
};

export function LevelScreen({ level, done, sound, hasNext, onBack, onComplete, onNext }: Props) {
  const [visual, setVisual] = useState<VisualState>({
    ready: false,
    hint: "Mové lo que hay en la pantalla.",
  });
  const [feedback, setFeedback] = useState("");
  const Visual = level.Visual;

  const onChange = useCallback((state: VisualState) => {
    setVisual((prev) => (prev.ready === state.ready && prev.hint === state.hint ? prev : state));
  }, []);

  function check() {
    if (!visual.ready) {
      setFeedback(`Todavía no cierra. ${visual.hint}`);
      return;
    }
    setFeedback("");
    if (!done && sound) playChime();
    onComplete();
  }

  return (
    <main className={`wrap level level-${level.kind}`}>
      <button type="button" className="back" onClick={onBack}>
        ← Mapa
      </button>
      <header className="level-head">
        <p className="kicker">
          {level.kind === "math" ? "Matemática" : "Física"} · Estación {level.index} de 10
        </p>
        <h1>{level.title}</h1>
        {level.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </header>
      <div className="level-grid">
        <div className="play-column">
          <section className="card visual-card" aria-label="Ejemplo para mover">
            <Visual onChange={onChange} />
          </section>
          <section className="card exercise">
            <h2>Para abrir la siguiente</h2>
            <p>{level.goal}</p>
            <p className={`live-hint ${visual.ready ? "ready" : ""}`} aria-live="polite">
              {visual.hint}
            </p>
            {done ? (
              <div className="success">
                <Burst />
                <h3>Estación lista</h3>
                <p>
                  {hasNext
                    ? "Joya. Esta queda hecha y la que sigue ya está abierta."
                    : "Cerraste la última estación de esta tanda. Podés volver al mapa y repasar cualquiera."}
                </p>
                {hasNext ? (
                  <button type="button" onClick={onNext}>
                    Seguir
                  </button>
                ) : (
                  <button type="button" onClick={onBack}>
                    Volver al mapa
                  </button>
                )}
              </div>
            ) : (
              <button type="button" onClick={check}>
                Comprobar
              </button>
            )}
            {feedback && !done && <p className="feedback">{feedback}</p>}
          </section>
        </div>
        <ChatPanel level={level} />
      </div>
    </main>
  );
}

function Burst() {
  return (
    <div className="burst" aria-hidden="true">
      {Array.from({ length: 14 }, (_, index) => (
        <span key={index} style={{ ["--i" as string]: index }} />
      ))}
    </div>
  );
}
