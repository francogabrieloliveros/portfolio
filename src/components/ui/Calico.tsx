"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useState } from "react";

export function Calico() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");

  const { messages, sendMessage, setMessages, status } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

  const handleToggle = () => {
    if (isOpen) {
      setMessages([]);
      setInput("");
    }
    setIsOpen((prev) => !prev);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage({ parts: [{ type: "text", text: input }] });
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="box flex h-96 w-[min(20rem,calc(100vw-48px))] flex-col">
          <div
            data-lenis-prevent
            className="flex-1 space-y-3 overflow-y-auto p-4"
          >
            <div className="max-w-[85%] border border-ink bg-white px-3 py-2 text-sm text-gray-800">
              Hi I&apos;m Calico! Franco&apos;s AI chatbot assistant. How can I
              help you today?
            </div>

            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[85%] px-3 py-2 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-ink text-mist"
                    : "border border-ink bg-white text-ink"
                }`}
              >
                {message.parts.map((part, i) => {
                  if (part.type === "text") {
                    return <span key={`${message.id}-${i}`}>{part.text}</span>;
                  }
                  return null;
                })}
              </div>
            ))}

            {status === "submitted" && (
              <div className="max-w-[85%] border border-ink bg-white px-3 py-2 text-sm text-gray-500">
                Calico is typing…
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2 border-t-2 border-ink p-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Calico..."
              className="min-w-0 flex-1 border border-ink bg-white px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={status !== "ready"}
              className="btn text-sm disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={handleToggle}
        aria-label={isOpen ? "Close Calico chat" : "Chat with Calico"}
        className="btn text-sm shadow-[4px_4px_0_#000]"
      >
        {isOpen ? (
          <span className="text-lg leading-none">&times;</span>
        ) : (
          "Chat with Calico"
        )}
      </button>
    </div>
  );
}
