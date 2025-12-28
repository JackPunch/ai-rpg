import { create } from "zustand";

type SystemMessage = { role: "system"; content: string };
type UserMessage = { role: "user"; content: string };
type AssistantMessage = { role: "assistant"; content: string };

type Message = SystemMessage | UserMessage | AssistantMessage;

type MessageState = {
  history: Message[];
  startPrompt: string;
  endPrompt: string;
  index: number | null;

  setStartPrompt: (prompt: string) => void;
  setEndPrompt: (prompt: string) => void;
  addUserPrompt: (prompt: string) => void;
  recordAiResponse: (response: string) => void;
  setIndex: (index: number) => void;
  combineFullMessages: () => Message[];
  reset: () => void;
};

const useMessages = create<MessageState>((set, get) => ({
  history: [],
  startPrompt: "",
  endPrompt: "",
  index: null,

  setStartPrompt: (prompt: string) => set({ startPrompt: prompt.trim() }),
  setEndPrompt: (prompt: string) => set({ endPrompt: prompt.trim() }),
  addUserPrompt: (prompt: string) =>
    set((state) => ({
      history: [...state.history, { role: "user", content: prompt.trim() }],
    })),
  recordAiResponse: (response: string) =>
    set((state) => ({
      history: [
        ...state.history,
        { role: "assistant", content: response.trim() },
      ],
    })),
  setIndex: (index: number) => {
    const state = get();
    if (index >= 0 && index < state.history.length) set({ index });
  },
  combineFullMessages: () => {
    const state = get();
    const msgs: Message[] = [];
    if (state.startPrompt.trim())
      msgs.push({ role: "system", content: state.startPrompt });
    msgs.push(...state.history);
    if (state.endPrompt.trim())
      msgs.push({ role: "system", content: state.endPrompt });
    return msgs;
  },
  reset: () =>
    set({ history: [], startPrompt: "", endPrompt: "", index: null }),
}));

export default useMessages;
export type { Message, SystemMessage, UserMessage, AssistantMessage };
