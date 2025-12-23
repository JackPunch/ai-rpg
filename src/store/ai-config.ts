import { create } from "zustand";

type AiConfig = {
  baseUrl: string;
  apiKey: string;
  modelName: string;
};

type Action = {
  updateBaseUrl: (baseUrl: AiConfig["baseUrl"]) => void;
  updateApiKey: (apiKey: AiConfig["apiKey"]) => void;
  updateModelName: (modelName: AiConfig["modelName"]) => void;
};

const useAiConfig = create<AiConfig & Action>((set) => ({
  baseUrl: "",
  apiKey: "",
  modelName: "",
  updateBaseUrl: (baseUrl) => set(() => ({ baseUrl: baseUrl })),
  updateApiKey: (apiKey) => set(() => ({ apiKey: apiKey })),
  updateModelName: (modelName) => set(() => ({ modelName: modelName })),
}));

export default useAiConfig;
