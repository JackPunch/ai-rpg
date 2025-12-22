export default function ChatPage() {
  return (
    <div className="min-h-screen grid grid-rows-[60px_1fr_1fr_60px] md:grid-cols-[20vw_1fr] md:grid-rows-[30px_2fr_1fr_30px]">
      <div className="border md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-2">
        top bar
      </div>
      <div className="border hidden md:col-start-1 md:col-end-2 md:row-start-2 md:row-end-4 md:block">
        side bar
      </div>
      <div className="border md:col-start-2 md:col-end-3 md:row-start-2 md:row-end-3">
        picture
      </div>
      <div className="border md:col-start-2 md:col-end-3 md:row-start-3 md:row-end-4">
        chat area
      </div>
      <div className="border md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-5">
        bottom bar
      </div>
    </div>
  );
}
