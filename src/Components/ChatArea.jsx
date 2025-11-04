import React from "react";
import { useChatStore } from "../store/chatStore";
import MessageBubble from "./Message";

const ChatArea = () => {
  const { messages, isLoading } = useChatStore();

  return (
    <div className="flex-1 flex flex-col px-3 sm:px-4 md:px-6 py-4 sm:py-6 overflow-y-auto text-white">
      {messages.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-300 text-2xl sm:text-4xl text-center font-medium">
            What do you want to know?
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 max-w-2xl mx-auto w-full">
          {messages.map((msg, i) => (
            <MessageBubble key={i} sender={msg.sender} text={msg.text} />
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-neutral-800 text-gray-400 px-3 sm:px-4 py-2 rounded-xl animate-pulse text-sm sm:text-base">
                AI is thinking...
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ChatArea;
