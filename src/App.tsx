import { useEffect, useState } from "react";
import { LevelScreen } from "./components/LevelScreen";
import { MapScreen } from "./components/MapScreen";
import { isUnlocked, levelById, nextLevel } from "./levels";
import { loadProgress, saveProgress, type Progress } from "./storage";
import type { LevelId } from "./types";

function readRoute(): string {
  return window.location.hash.replace(/^#\/?/, "");
}

function go(id: string) {
  const next = id ? `#/${id}` : "#/";
  if (window.location.hash === next) return;
  window.location.hash = next;
}

export function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [route, setRoute] = useState(readRoute);
  const [note, setNote] = useState("");
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const level = levelById(route);
  const locked = level ? !isUnlocked(level, progress.completed) : false;

  useEffect(() => {
    const title = level && !locked ? `${level.title} — Bitácora` : "Bitácora — taller para Alejandro";
    document.title = title;
    window.scrollTo(0, 0);
  }, [level, locked]);

  function update(next: Progress) {
    setProgress(next);
  }

  function complete(id: LevelId) {
    setProgress((current) => {
      if (current.completed.includes(id)) return current;
      return { ...current, completed: [...current.completed, id] };
    });
  }

  const soundButton = (
    <button
      type="button"
      className="ghost tiny"
      aria-pressed={progress.sound}
      onClick={() => update({ ...progress, sound: !progress.sound })}
    >
      {progress.sound ? "Con sonido" : "Sin sonido"}
    </button>
  );

  let body;
  if (level && !locked) {
    const upcoming = nextLevel(level.id);
    body = (
      <LevelScreen
        level={level}
        done={progress.completed.includes(level.id)}
        sound={progress.sound}
        hasNext={upcoming !== null}
        onBack={() => go("")}
        onComplete={() => complete(level.id)}
        onNext={() => {
          if (upcoming) go(upcoming.id);
        }}
      />
    );
  } else {
    body = (
      <MapScreen
        completed={progress.completed}
        note={locked ? "Esa estación sigue cerrada. Terminá la anterior para abrirla." : note}
        confirmingReset={confirmingReset}
        onOpen={(id) => {
          setNote("");
          go(id);
        }}
        onResetRequest={() => setConfirmingReset(true)}
        onResetCancel={() => setConfirmingReset(false)}
        onResetConfirm={() => {
          update({ completed: [], sound: progress.sound });
          setConfirmingReset(false);
          setNote("Listo: el progreso de este navegador quedó en cero.");
          go("");
        }}
      />
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark" aria-hidden="true" />
          <span>Bitácora</span>
        </a>
        <div className="top-actions">
          {soundButton}
          <span className="count">
            {progress.completed.length}/10
          </span>
        </div>
      </header>
      {body}
    </div>
  );
}
