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
      return NextResponse.json(
        { data: null, error: 'Word not found', usage: { remaining, limit: key.daily_limit } },
        { status: 404 }
      );
    }

    const entries = await res.json();
    const entry = entries[0];

    await logUsage(key.id, `/api/v1/word/${word}`);

    const synonyms = entry.meanings?.flatMap((m: Record<string, unknown>) =>
      (m.synonyms as string[]) || []
    ) || [];

    return NextResponse.json({
      data: {
        word: entry.word,
        phonetic: entry.phonetic || null,
        phonetics: entry.phonetics || [],
        meanings: entry.meanings || [],
        synonyms: [...new Set(synonyms)],
        sourceUrls: entry.sourceUrls || [],
      },
      error: null,
      usage: { remaining, limit: key.daily_limit },
    });
  } catch {
    return NextResponse.json({ data: null, error: 'Internal server error' }, { status: 500 });
  }
}
