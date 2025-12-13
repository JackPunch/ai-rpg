function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Welcome to AI RPG</h1>
      <button className="mb-1 cursor-pointer border rounded" type="button">
        New game
      </button>
      <button className="mb-1 cursor-pointer border rounded" type="button">
        Continue
      </button>
      <button className="mb-1 cursor-pointer border rounded" type="button">
        Download save
      </button>
      <button className="mb-1 cursor-pointer border rounded" type="button">
        Upload save
      </button>
      <button className="cursor-pointer border rounded" type="button">
        Settings
      </button>
    </div>
  );
}

export default App;
