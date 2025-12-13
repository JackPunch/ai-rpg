export default function ChatPage() {
  return (
    <div className="min-h-screen grid grid-cols-[20vw_1fr] grid-rows-[30px_2fr_1fr_30px]">
      <div className="col-start-1 col-end-3 row-start-1 row-end-2 border">
        top bar
      </div>
      <div className="col-start-1 col-end-2 row-start-2 row-end-4 border">
        side bar
      </div>
      <div className="col-start-2 col-end-3 row-start-2 row-end-3 border">
        picture
      </div>
      <div className="col-start-2 col-end-3 row-start-3 row-end-4 border">
        chat area
      </div>
      <div className="col-start-1 col-end-3 row-start-4 row-end-5 border">
        bottom bar
      </div>
    </div>
  );
}
