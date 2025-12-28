import { create } from "zustand";
import { persist } from "zustand/middleware";

type AiConfig = {
  url: string;
  apiKey: string;
  model: string;
};

type Action = {
  updateUrl: (baseUrl: AiConfig["url"]) => void;
  updateApiKey: (apiKey: AiConfig["apiKey"]) => void;
  updateModel: (modelName: AiConfig["model"]) => void;
};

const useAiConfig = create<AiConfig & Action>()(
  persist(
    (set) => ({
      url: "https://api.deepseek.com/chat/completions",
      apiKey: "",
      model: "deepseek-chat",
      updateUrl: (url) => set(() => ({ url })),
      updateApiKey: (apiKey) => set(() => ({ apiKey })),
      updateModel: (model) => set(() => ({ model })),
    }),
    {
      name: "ai-config-storage",
    },
  ),
);

export default useAiConfig;
export type { AiConfig };
