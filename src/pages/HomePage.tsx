import { Button } from "@/components/ui/button";
import SettingsDialog from "@/components/SettingsDialog";
import { useNavigate } from "react-router";
import useMessages from "@/store/messages";
import useChat from "@/hooks/use-chat";
import useAiConfig from "@/store/ai-config";

function HomePage() {
  const navigate = useNavigate();
  const setStartPrompt = useMessages((state) => state.setStartPrompt);
  const systemPrompt = "You are a helpful assistant.";
  const url = useAiConfig((state) => state.url);
  const model = useAiConfig((state) => state.model);
  const apiKey = useAiConfig((state) => state.apiKey);
  const chat = useChat({ url, model, apiKey }, false);
  const recordAiResponse = useMessages((state) => state.recordAiResponse);
  const setIndex = useMessages((state) => state.setIndex);
  const addUserPrompt = useMessages((state) => state.addUserPrompt);
  const reset = useMessages((state) => state.reset);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to AI RPG</h1>
      <div className="w-40 grid gap-2">
        <Button
          type="button"
          onClick={() => {
            reset();
            setStartPrompt(systemPrompt);
            addUserPrompt("Hello!");
            const messages = useMessages.getState().combineFullMessages();
            chat(messages).then((res) => {
              recordAiResponse(res);
              setIndex(0);
            });
            navigate("/chat");
          }}
        >
          New game
        </Button>
        <Button type="button" onClick={() => navigate("/chat")}>
          Continue
        </Button>
        <Button type="button">Download save</Button>
        <Button type="button">Upload save</Button>
        <SettingsDialog />
      </div>
    </div>
  );
}

export default HomePage;
