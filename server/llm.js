import OpenAI from "openai";

export async function llm(ask) {
  const client = new OpenAI({
    baseURL: "http://localhost:11434/v1",
    apiKey: "local-dev", // Required by SDK signature, ignored by most local servers
  });

  const response = await client.chat.completions.create({
    model: "qwen2.5-coder:7b", // Replace with a model pulled/loaded locally
    messages: [{ role: "user", content: ask }],
  });

  return response.choices[0].message.content;
}
