interface Message {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
}

interface Request {
  url: string;
  apiKey: string;
  model: string;
  messages: Message[];
  stream: boolean;
}

interface Response {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: [
    {
      index: number;
      message: { role: "assistant"; content: string };
      logprobs: null | number;
      finish_reason: "stop" | "length" | "content_filter";
    },
  ];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
    prompt_tokens_details: {
      cached_tokens: number;
    };
    prompt_cache_hit_tokens: number;
    prompt_cache_miss_tokens: number;
  };
  system_fingerprint: string;
}

export async function fetchChatCompletion(request: Request): Promise<string> {
  const { url, apiKey, model, messages, stream } = request;
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };
  const method = "POST";
  const body = JSON.stringify({
    model,
    messages,
    stream,
  });

  try {
    const response = await fetch(url, { method, headers, body });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const jsonResponse: Response = await response.json();
    return jsonResponse.choices[0].message.content;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

interface Config {
  url: string;
  apiKey: string;
  model: string;
  stream: boolean;
}

export default function useChat(config: Config) {
  const chat = (messages: Message[]) =>
    fetchChatCompletion({ ...config, messages });
  return chat;
}
