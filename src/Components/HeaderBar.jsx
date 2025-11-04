import React from "react";
import { Menu } from "lucide-react";
import { useChatStore } from "../store/chatStore";

const HeaderBar = () => {
  const { toggle_sidebar } = useChatStore();

  return (
    <div className="flex justify-between items-center py-3 sm:py-4 px-4 sm:px-6 border-b border-neutral-800 lg:hidden">
      <div className="flex items-center gap-3">
        <button
          onClick={toggle_sidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-neutral-800 text-gray-400 hover:text-white transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-xl sm:text-2xl font-semibold text-white">perplexity</h1>
      </div>
    </div>
  );
};

export default HeaderBar;
