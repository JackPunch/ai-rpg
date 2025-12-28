import ChatCard from "@/components/ChatCard";
import { Card } from "@/components/ui/card";

export default function ChatPage() {
  return (
    <div className="ml-1 mr-1 min-h-screen grid gap-1 grid-rows-[60px_1fr_1fr_60px] md:grid-cols-[20vw_1fr] md:grid-rows-[30px_2fr_1fr_30px]">
      <div className="md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-2"></div>
      <div className="hidden md:col-start-1 md:col-end-2 md:row-start-2 md:row-end-4 md:block">
        <Card className="w-full h-full"></Card>
      </div>
      <div className="md:col-start-2 md:col-end-3 md:row-start-2 md:row-end-3">
        <Card className="w-full h-full"></Card>
      </div>
      <div className="md:col-start-2 md:col-end-3 md:row-start-3 md:row-end-4">
        <ChatCard />
      </div>
      <div className="md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-5"></div>
    </div>
  );
}
