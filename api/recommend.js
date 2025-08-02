import { Configuration, OpenAIApi } from "openai";

export default async function handler(req, res) {
  const { question, usage, budget, brand } = req.body;
  const prompt = `Ich brauche passende PC-Hardware. Nutzung: ${usage}, Budget: ${budget}, Marke: ${brand}. Nutzerfrage: ${question}`;

  const configuration = new Configuration({ apiKey: process.env.OPENAI_API_KEY });
  const openai = new OpenAIApi(configuration);

  const completion = await openai.createChatCompletion({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }],
  });

  const result = completion.data.choices[0].message.content;
  res.status(200).json({ result });
}