import { Button } from "@/components/ui/button";
import SettingsDialog from "@/components/SettingsDialog";
import { useNavigate } from "react-router";

function App() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to AI RPG</h1>
      <Button className="mb-1" type="button" onClick={() => navigate("/chat")}>
        New game
      </Button>
      <Button className="mb-1" type="button" onClick={() => navigate("/chat")}>
        Continue
      </Button>
      <Button className="mb-1" type="button">
        Download save
      </Button>
      <Button className="mb-1" type="button">
        Upload save
      </Button>
      <SettingsDialog />
    </div>
  );
}

export default App;
