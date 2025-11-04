import { create } from "zustand";

// Helper function to truncate title
const truncate_title = (text, max_length = 50) =>
  text.length > max_length ? text.substring(0, max_length) + "..." : text;

// Helper function to update thread messages
const update_thread_messages = (threads, thread_id, messages) =>
  threads.map((t) => (t.id === thread_id ? { ...t, messages } : t));

export const useChatStore = create((set) => ({
  threads: [],
  currentThreadId: null,
  messages: [],
  isLoading: false,
  sidebar_open: false,

  toggle_sidebar: () => set((state) => ({ sidebar_open: !state.sidebar_open })),
  close_sidebar: () => set({ sidebar_open: false }),

  sendMessage: (userMessage) => {
    set((state) => {
      const updated_messages = [
        ...state.messages,
        { sender: "user", text: userMessage },
      ];

      let current_thread_id = state.currentThreadId;
      let updated_threads = state.threads;

      if (!current_thread_id) {
        // Create new thread with message as title
        const new_thread = {
          id: Date.now(),
          title: truncate_title(userMessage),
          messages: updated_messages,
        };
        current_thread_id = new_thread.id;
        updated_threads = [new_thread, ...state.threads];
      } else {
        // Update existing thread
        const current_thread = state.threads.find(
          (t) => t.id === current_thread_id
        );
        const should_update_title =
          current_thread?.messages.length === 0 &&
          current_thread?.title.toLowerCase() === "new chat";

        updated_threads = state.threads.map((t) =>
          t.id === current_thread_id
            ? {
                ...t,
                ...(should_update_title && { title: truncate_title(userMessage) }),
                messages: updated_messages,
              }
            : t
        );
      }

      return {
        messages: updated_messages,
        currentThreadId: current_thread_id,
        threads: updated_threads,
        isLoading: true,
      };
    });

    // Simulate AI response
    setTimeout(() => {
      set((state) => {
        const updated_messages = [
          ...state.messages,
          { sender: "ai", text: "This is a sample AI answer for testing." },
        ];

        return {
          messages: updated_messages,
          threads: update_thread_messages(
            state.threads,
            state.currentThreadId,
            updated_messages
          ),
          isLoading: false,
        };
      });
    }, 1500);
  },

  startThread: (title) => {
    const new_thread = {
      id: Date.now(),
      title,
      messages: [],
    };
    set((state) => ({
      threads: [new_thread, ...state.threads],
      currentThreadId: new_thread.id,
      messages: [],
    }));
  },

  selectThread: (threadId) => {
    set((state) => {
      const thread = state.threads.find((t) => t.id === threadId);
      return {
        currentThreadId: threadId,
        messages: thread?.messages || [],
      };
    });
  },
}));
