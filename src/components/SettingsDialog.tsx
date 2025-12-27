import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";
import useAiConfig from "@/store/ai-config";

export default function SettingsDialog() {
  const updateUrl = useAiConfig((state) => state.updateUrl);
  const updateModel = useAiConfig((state) => state.updateModel);
  const updateApiKey = useAiConfig((state) => state.updateApiKey);
  const url = useAiConfig((state) => state.url);
  const model = useAiConfig((state) => state.model);
  const apiKey = useAiConfig((state) => state.apiKey);

  const [open, setOpen] = useState(false); // 添加受控状态
  const [innerUrl, setInnerUrl] = useState(url);
  const [innerModel, setInnerModel] = useState(model);
  const [innerApiKey, setInnerApiKey] = useState(apiKey);

  // 处理弹窗状态变化
  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) {
      // 弹窗关闭时，将内部状态重置为当前 store 中的值（丢弃未保存的修改）
      setInnerUrl(url);
      setInnerModel(model);
      setInnerApiKey(apiKey);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUrl(innerUrl);
    updateModel(innerModel);
    updateApiKey(innerApiKey);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Setting</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Setting</DialogTitle>
            <DialogDescription>Set your ai config</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-3">
              <Label htmlFor="url">url</Label>
              <Input
                id="url"
                name="url"
                value={innerUrl}
                onChange={(e) => setInnerUrl(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="model">model</Label>
              <Input
                id="model"
                name="model"
                value={innerModel}
                onChange={(e) => setInnerModel(e.target.value)}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="apiKey">api key</Label>
              <Input
                id="apiKey"
                name="apiKey"
                value={innerApiKey}
                onChange={(e) => setInnerApiKey(e.target.value)}
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setInnerUrl(url);
                setInnerModel(model);
                setInnerApiKey(apiKey);
              }}
            >
              Reset
            </Button>
            <Button type="submit">Confirm</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
