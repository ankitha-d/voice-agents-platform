"use client";

import { useState, useEffect, useRef } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

type Message = {
  role: "user" | "ai";
  text: string;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const sentRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (listening) {
      sentRef.current = false;
      return;
    }

    if (
      transcript &&
      transcript.trim() !== "" &&
      !sentRef.current
    ) {
      sentRef.current = true;
      send();
    }
  }, [listening]);

  async function send() {
    const finalMessage = transcript.trim() || message.trim();

    if (!finalMessage) return;

    try {
      setLoading(true);

      const res = await fetch("http://127.0.0.1:8000/api/v1/chat/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: finalMessage,
        }),
      });

      if (!res.ok) {
        throw new Error("Backend Error");
      }

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "user",
          text: finalMessage,
        },
        {
          role: "ai",
          text: data.response,
        },
      ]);

      const speech = new SpeechSynthesisUtterance(data.response);
      speech.lang = "en-US";
      speech.rate = 1;
      speech.pitch = 1;

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);

      setMessage("");
      resetTranscript();
    } catch (err) {
      console.error(err);
      alert("Error: " + err);
    } finally {
      setLoading(false);
    }
  }

  if (!mounted) return null;

  if (!browserSupportsSpeechRecognition) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <h1 className="text-2xl text-red-600">
          Speech Recognition is not supported.
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center gap-8 p-10">
      <h1 className="text-5xl font-extrabold text-slate-900">
        🎙️ Voice Agents Platform
      </h1>

      <input
        className="w-full max-w-2xl rounded-xl border border-gray-300 bg-white p-4 text-lg text-black shadow"
        placeholder="Speak or type..."
        value={transcript || message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="flex gap-4">
        <button
          onClick={() => {
            resetTranscript();

            SpeechRecognition.startListening({
              continuous: false,
              language: "en-US",
            });
          }}
          className="rounded-xl bg-emerald-600 px-8 py-3 font-semibold text-white shadow hover:bg-emerald-700"
        >
          {listening ? "🎙️ Listening..." : "🎤 Speak"}
        </button>

        <button
          onClick={send}
          disabled={loading}
          className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>

      <div className="w-full max-w-2xl h-[500px] overflow-y-auto rounded-2xl border border-gray-300 bg-white p-6 shadow-xl">
        <h2 className="mb-6 text-2xl font-bold text-slate-800">
          Conversation
        </h2>

        {messages.length === 0 && (
          <p className="text-gray-500">
            Start talking...
          </p>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-4 rounded-xl p-4 ${
              msg.role === "user"
                ? "bg-blue-600 text-white text-right"
                : "bg-gray-200 text-black text-left"
            }`}
          >
            <strong className="block mb-1">
              {msg.role === "user" ? "You" : "AI"}
            </strong>

            {msg.text}
          </div>
        ))}
      </div>
    </main>
  );
}