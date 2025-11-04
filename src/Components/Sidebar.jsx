import React from "react";
import { Home, Search, Layout, BarChart2, Plus, User, X } from "lucide-react";
import { useChatStore } from "../store/chatStore";

const Sidebar = () => {
  const { threads, selectThread, startThread, currentThreadId, sidebar_open, close_sidebar } = useChatStore();

  // User profile data (local to component)
  const user = {
    first_name: "John",
    last_name: "Doe",
    profile_picture: null, // Can be a URL or null for placeholder
  };

  // Get initials for avatar fallback
  const get_initials = (first_name, last_name) => {
    return `${first_name?.[0] || ""}${last_name?.[0] || ""}`.toUpperCase();
  };

  const nav_items = [
    { icon: Home, label: "Home" },
    { icon: Search, label: "Search" },
    { icon: Layout, label: "Collections" },
    { icon: BarChart2, label: "Analytics" },
  ];

  const handle_thread_select = (thread_id) => {
    selectThread(thread_id);
    close_sidebar(); // Close sidebar on mobile after selection
  };

  const handle_new_chat = () => {
    startThread("New Chat");
    close_sidebar(); // Close sidebar on mobile after creating new chat
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebar_open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={close_sidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-50 bg-black text-white w-64 flex flex-col border-r border-neutral-800 h-screen transform transition-transform duration-300 ease-in-out ${
          sidebar_open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Mobile close button */}
        <button
          onClick={close_sidebar}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-neutral-800 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Perplexity Title - matches HeaderBar height */}
        <div className="flex items-center py-4 px-4 sm:px-6 border-b border-neutral-800">
          <h1 className="text-xl sm:text-2xl font-semibold text-white">perplexity</h1>
        </div>

        {/* New Chat Button */}
        <div className="flex items-center py-3 sm:py-4 px-3 sm:px-6 border-b border-neutral-800">
          <button
            className="w-full flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-medium rounded-lg transition-colors duration-200 text-sm sm:text-base"
            onClick={handle_new_chat}
          >
            <Plus size={18} />
            <span>New Chat</span>
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="flex flex-col px-2 sm:px-3 py-4">
          {nav_items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="flex items-center gap-2 sm:gap-3 px-2 sm:px-3 py-2 sm:py-2.5 rounded-lg hover:bg-neutral-800 text-gray-300 hover:text-white transition-colors duration-200"
              >
                <Icon size={18} className="sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Chat History */}
        <div className="flex-1 flex flex-col overflow-hidden px-2 sm:px-3 pb-4">
          <h2 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3 px-2 sm:px-3">
            Chat History
          </h2>
          <div className="flex-1 flex flex-col gap-1 overflow-y-auto">
            {threads.length === 0 ? (
              <p className="text-gray-500 text-xs sm:text-sm px-2 sm:px-3 py-2 text-center">
                No chat history
              </p>
            ) : (
              threads.map((thread) => {
                const is_active = thread.id === currentThreadId;
                return (
                  <button
                    key={thread.id}
                    onClick={() => handle_thread_select(thread.id)}
                    className={`text-left px-2 sm:px-3 py-2 rounded-lg transition-colors duration-200 ${
                      is_active
                        ? "bg-neutral-800 text-white"
                        : "text-gray-400 hover:bg-neutral-800/50 hover:text-gray-200"
                    }`}
                  >
                    <span className="text-xs sm:text-sm truncate block">{thread.title}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* User Profile - matches ChatInput height */}
        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-4 sm:py-3 border-t border-neutral-800">
          {user.profile_picture ? (
            <img
              src={user.profile_picture}
              alt={`${user.first_name} ${user.last_name}`}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-cyan-500 flex items-center justify-center shrink-0">
              <span className="text-black font-semibold text-xs sm:text-sm">
                {get_initials(user.first_name, user.last_name)}
              </span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-medium text-white truncate">
              {user.first_name} {user.last_name}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
