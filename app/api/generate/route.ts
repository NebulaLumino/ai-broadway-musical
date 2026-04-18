import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
        baseURL: 'https://api.deepseek.com/v1'
      });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const f1: string = body.f1 || '';
    const f2: string = body.f2 || '';
    const f3: string = body.f3 || '';
    const f4: string = body.f4 || '';
    const userContent = `Story Premise: ${f1}\nTarget Demographic: ${f2}\nMusic Style: ${f3}\nCultural Relevance: ${f4}`;
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: 'You are a visionary musical theater writer and producer. Given story premise, target demographic, music style, and cultural relevance, generate a comprehensive Broadway musical concept including: musical title and logline, synopsis across acts, main characters with descriptions, score style and musical numbers breakdown (list 8-10 songs with their placement), production design and staging concept, cultural and social relevance, target audience and market positioning, and potential awards or recognition the show might pursue. Format with clear sections.' },
        { role: 'user', content: userContent },
      ]
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}