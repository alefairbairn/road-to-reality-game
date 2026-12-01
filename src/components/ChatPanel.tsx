import { useEffect, useId, useRef, useState } from "react";
import { fallbackFor, matchIntent } from "../matchQuestion";
import type { Level } from "../types";

type Message = {
  id: number;
  from: "luma" | "ale";
  text: string;
};

type Props = {
  level: Level;
};

export function ChatPanel({ level }: Props) {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "luma", text: level.greeting },
  ]);
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    log.scrollTop = log.scrollHeight;
  }, [messages]);

  function push(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const intent = matchIntent(trimmed, level.intents);
    const answer = intent ? intent.answer : fallbackFor(level.fallbackLead, level.suggested);
    const userId = nextId.current++;
    const lumaId = nextId.current++;
    setMessages((current) =>
      [
        ...current,
        { id: userId, from: "ale" as const, text: trimmed },
        { id: lumaId, from: "luma" as const, text: answer },
      ].slice(-40),
    );
    setDraft("");
  }

  return (
    <aside className="card chat">
      <div className="chat-head">
        <span className="luma-dot" aria-hidden="true" />
        <div>
          <h2>Luma</h2>
          <p>Preguntas de esta estación, con respuestas ya escritas.</p>
        </div>
      </div>
      <div className="log" ref={logRef} role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((message) => (
          <p key={message.id} className={`bubble ${message.from}`}>
            <span className="who">{message.from === "luma" ? "Luma" : "Alejandro"}</span>
            {message.text}
          </p>
        ))}
      </div>
      <div className="chips" aria-label="Preguntas preparadas">
        {level.suggested.map((question) => (
          <button key={question} type="button" className="chip" onClick={() => push(question)}>
            {question}
          </button>
        ))}
      </div>
      <form
        className="composer"
        onSubmit={(event) => {
          event.preventDefault();
          push(draft);
        }}
      >
        <label className="sr-only" htmlFor={inputId}>
          Pregunta para Luma
        </label>
        <input
          id={inputId}
          value={draft}
          maxLength={400}
          autoComplete="off"
          enterKeyHint="send"
          placeholder="Escribí tu pregunta..."
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit">Preguntar</button>
      </form>
    </aside>
  );
}
