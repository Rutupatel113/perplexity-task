import React from "react";

const Message = ({ sender, text }) => {
  const isUser = sender === "user";
  return (
    <div
      className={`max-w-[85%] sm:max-w-xl px-3 sm:px-4 py-2 rounded-xl text-sm sm:text-base ${
        isUser
          ? "bg-cyan-600 text-black self-end"
          : "bg-neutral-800 text-gray-100 self-start"
      }`}
    >
      {text}
    </div>
  );
};

export default Message;
