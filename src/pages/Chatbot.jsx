import { useEffect, useRef, useState } from "react";
import { getCurrentUser, getChatsFor, saveChatsFor } from "../utils/storage";

function botReply(text) {
  const t = text.toLowerCase();

  // quick intents
  if (t.includes("period") || t.includes("cycle")) {
    return "Tip: Log your start date and symptoms. A typical cycle is 26–32 days. I can estimate your next date from your Period Tracker entries.";
  }
  if (t.includes("mood") || t.includes("stress") || t.includes("anx")) {
    return "Try a 2-minute breathing break: inhale 4s, hold 4s, exhale 6s — repeat 5 times. You can log a mood in Mental Health.";
  }
  if (t.includes("doctor") || t.includes("appointment")) {
    return "Before an appointment, list top 3 concerns and current meds. Keep a notes list in the app so you don’t forget.";
  }
  if (t.includes("diet") || t.includes("food") || t.includes("meal")) {
    return "Balanced plate: protein + veggies + whole grains + healthy fats. Hydration target: ~2–2.5L/day (adjust for activity).";
  }
  if (t.includes("sleep")) {
    return "Aim for a consistent sleep window. Try dimming lights and screens 60–90 minutes before bed.";
  }

  return "I can help with cycle tips, mood support, sleep, diet, and appointment prep. Ask me anything 💜";
}

export default function Chatbot() {
  const me = getCurrentUser();
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);

  // load from storage
  useEffect(() => {
    setMessages(getChatsFor(me.id));
  }, [me.id]);

  // auto-scroll + persist
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
    saveChatsFor(me.id, messages);
  }, [messages, me.id]);

  function send() {
    const text = draft.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), author: "You", text };
    setDraft("");

    // push user message
    setMessages(m => [...m, userMsg]);

    // bot typing delay
    setTimeout(() => {
      const reply = { id: Date.now() + 1, author: "Bot", text: botReply(text) };
      setMessages(m => [...m, reply]);
    }, 400);
  }

  function onKey(e) {
    if (e.key === "Enter") send();
  }

  function clearChat() {
    if (!window.confirm("Clear this conversation?")) return;
    setMessages([]);
  }

  return (
    <section className="chat">
      <h1 className="h1">Chatbot</h1>

      <div className="card" style={{ marginBottom: 10, display: "flex", gap: 8 }}>
        <button className="btn" onClick={() => setDraft("period tips")}>Period tips</button>
        <button className="btn" onClick={() => setDraft("mood help")}>Mood help</button>
        <button className="btn" onClick={() => setDraft("sleep routine")}>Sleep</button>
        <button className="btn ghost" onClick={clearChat}>Clear</button>
      </div>

      <div className="chatbox card">
        {messages.map(m => (
          <div key={m.id} className={`bubble ${m.author === "You" ? "mine" : "theirs"}`}>
            <div className="bubble-author">{m.author}</div>
            <div className="bubble-text">{m.text}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="composer">
        <input
          className="input grow"
          placeholder="Ask me about period, mood, sleep, diet…"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={onKey}
        />
        <button className="btn primary" onClick={send}>Send</button>
      </div>
    </section>
  );
}
