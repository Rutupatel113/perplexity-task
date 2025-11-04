import React, { useState } from "react";
import { Send } from "lucide-react";
import { useChatStore } from "../store/chatStore";

const ChatInput = () => {
  const [input, setInput] = useState("");
  const { sendMessage, isLoading } = useChatStore();

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 border-t border-neutral-800 bg-neutral-950">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Ask anything..."
        className="flex-1 bg-neutral-900 border border-neutral-700 rounded-xl px-3 sm:px-4 py-2 text-gray-200 focus:outline-none focus:border-cyan-400 text-sm sm:text-base"
      />
      <button
        onClick={handleSend}
        className={`p-2 rounded-md flex-shrink-0 ${
          isLoading ? "bg-gray-600" : "bg-cyan-500 hover:bg-cyan-400"
        } text-black transition-colors`}
        disabled={isLoading}
        aria-label="Send message"
      >
        <Send size={18} className="sm:w-5 sm:h-5" />
      </button>
    </div>
  );
};

export default ChatInput;
