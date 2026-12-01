import { LEVELS, isUnlocked } from "../levels";
import type { LevelId } from "../types";

type Props = {
  completed: string[];
  note?: string;
  confirmingReset: boolean;
  onOpen: (id: LevelId) => void;
  onResetRequest: () => void;
  onResetConfirm: () => void;
  onResetCancel: () => void;
};

export function MapScreen({
  completed,
  note,
  confirmingReset,
  onOpen,
  onResetRequest,
  onResetConfirm,
  onResetCancel,
}: Props) {
  const doneCount = LEVELS.filter((level) => completed.includes(level.id)).length;
  const nextId = LEVELS.find((level) => isUnlocked(level, completed) && !completed.includes(level.id))?.id;

  return (
    <main className="wrap map">
      <section className="intro">
        <p className="eyebrow">Taller para Alejandro</p>
        <h1>Bitácora</h1>
        <p>
          Che, Alejandro. Esta bitácora es un juego-taller: una estación de matemática, una de física, y
          así. En cada una hay algo para mover y un cierre corto para abrir la que sigue.
        </p>
        <p>
          La inspiración son los temas de <em>The Road to Reality</em>, de Roger Penrose. Los textos, los
          dibujos y los ejercicios son originales: no salen del libro.
        </p>
        <p className="quiet">
          No hay cuenta ni servidor. Lo que completes queda guardado en este navegador.
        </p>
        <div
          className="meter"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={LEVELS.length}
          aria-valuenow={doneCount}
          aria-label="Estaciones listas"
        >
          <span style={{ width: `${(doneCount / LEVELS.length) * 100}%` }} />
        </div>
        <p className="meter-label">
          {doneCount} de {LEVELS.length} estaciones listas
        </p>
        {doneCount === LEVELS.length && (
          <p className="banner">Cerraste las diez. Podés entrar de nuevo a cualquiera para repasarla.</p>
        )}
        {note && <p className="banner warn">{note}</p>}
      </section>

      <ol className="stations">
        {LEVELS.map((level) => {
          const unlocked = isUnlocked(level, completed);
          const done = completed.includes(level.id);
          const current = level.id === nextId;
          const status = done ? "Lista" : unlocked ? (current ? "Te toca" : "Abierta") : "Cerrada";
          return (
            <li key={level.id}>
              <button
                type="button"
                className={`station ${level.kind} ${done ? "done" : ""} ${current ? "current" : ""}`}
                disabled={!unlocked}
                onClick={() => onOpen(level.id)}
              >
                <span className="num">{String(level.index).padStart(2, "0")}</span>
                <span className="station-copy">
                  <span className="kind">{level.kind === "math" ? "Matemática" : "Física"}</span>
                  <span className="station-title">{level.title}</span>
                  <span className="blurb">{level.blurb}</span>
                </span>
                <span className="status">{status}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="reset-row">
        {confirmingReset ? (
          <div className="confirm">
            <p>¿Borro el progreso de este navegador?</p>
            <button type="button" className="danger" onClick={onResetConfirm}>
              Sí, borrar
            </button>
            <button type="button" className="ghost" onClick={onResetCancel}>
              Cancelar
            </button>
          </div>
        ) : (
          <button type="button" className="ghost" onClick={onResetRequest}>
            Borrar progreso
          </button>
        )}
      </div>
    </main>
  );
}
