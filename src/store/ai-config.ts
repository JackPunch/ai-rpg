import { create } from "zustand";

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

const useAiConfig = create<AiConfig & Action>((set) => ({
  url: "",
  apiKey: "",
  model: "",
  updateUrl: (url) => set(() => ({ url })),
  updateApiKey: (apiKey) => set(() => ({ apiKey })),
  updateModel: (model) => set(() => ({ model })),
}));

export default useAiConfig;
export type { AiConfig };
