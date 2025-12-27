import { Button } from "@/components/ui/button";

function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to AI RPG</h1>
      <Button className="mb-1 cursor-pointer border rounded" type="button">
        New game
      </Button>
      <Button className="mb-1 cursor-pointer border rounded" type="button">
        Continue
      </Button>
      <Button className="mb-1 cursor-pointer border rounded" type="button">
        Download save
      </Button>
      <Button className="mb-1 cursor-pointer border rounded" type="button">
        Upload save
      </Button>
      <Button className="cursor-pointer border rounded" type="button">
        Settings
      </Button>
    </div>
  );
}

export default App;
