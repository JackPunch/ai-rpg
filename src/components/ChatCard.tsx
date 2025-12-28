import useMessages from "@/store/messages";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ChatCard() {
  const history = useMessages((state) => state.history);
  const index = useMessages((state) => state.index);
  const setIndex = useMessages((state) => state.setIndex);
  return (
    <Card className="w-full h-full">
      <CardHeader>
        <CardTitle>{index !== null ? history[index].role : ""}</CardTitle>
      </CardHeader>
      <CardContent className="h-full flex flex-col justify-between">
        <p>{index !== null ? history[index].content : ""}</p>
        <div className="flex justify-between">
          <Button
            onClick={() => {
              if (index !== null && index > 0) {
                setIndex(index - 1);
              }
            }}
          >
            <ArrowLeft />
          </Button>
          <Button
            onClick={() => {
              if (index !== null && index < history.length - 1) {
                setIndex(index + 1);
              }
            }}
          >
            <ArrowRight />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
