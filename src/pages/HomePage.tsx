import { Button } from "@/components/ui/button";
import SettingsDialog from "@/components/SettingsDialog";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to AI RPG</h1>
      <Button className="mb-1" type="button">
        New game
      </Button>
      <Button className="mb-1" type="button">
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
