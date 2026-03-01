import { NextRequest, NextResponse } from 'next/server';
import { validateApiKey, logUsage } from '@/lib/api-auth';

export async function GET(req: NextRequest, { params }: { params: Promise<{ word: string }> }) {
  const result = await validateApiKey(req);
  if (result instanceof NextResponse) return result;

  const { word } = await params;
  const { key, remaining } = result;

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!res.ok) {
      return NextResponse.json({ data: null, error: 'Word not found', usage: { remaining, limit: key.daily_limit } }, { status: 404 });
    }

    const entries = await res.json();
    const entry = entries[0];
    await logUsage(key.id, `/api/v1/word/${word}/definition`);

    const definitions = entry.meanings?.map((m: Record<string, unknown>) => ({
      partOfSpeech: m.partOfSpeech,
      definitions: ((m.definitions as Array<{ definition: string }>) || []).map((d) => d.definition),
    })) || [];

    return NextResponse.json({
      data: { word: entry.word, definitions },
      error: null,
      usage: { remaining, limit: key.daily_limit },
    });
  } catch {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}
