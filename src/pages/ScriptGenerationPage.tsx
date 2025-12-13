export default function ScriptGenerationPage() {
  return (
    <form className="w-[50vw] m-auto mt-[30vh] flex flex-col justify-center items-center">
      <h1 className="text-4xl font-bold mb-8">Script Generation Page - TODO</h1>
      <div className="flex justify-between w-full">
        <input
          id="script_prompt"
          name="script_prompt"
          className="flex-auto border border-gray-300 rounded-md p-2 mr-4"
        />
        <button
          type="submit"
          className="flex-initial border border-gray-300 rounded-md p-2 cursor-pointer"
        >
          Generate Script
        </button>
      </div>
    </form>
  );
}
