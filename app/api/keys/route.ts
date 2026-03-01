import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createHash, randomBytes } from 'crypto';
import sql from '@/lib/db';

async function ensureUser(authUserId: string) {
  const existing = await sql`SELECT * FROM snapdict_users WHERE auth_user_id = ${authUserId} LIMIT 1`;
  if (existing.length > 0) return existing[0];
  const [user] = await sql`INSERT INTO snapdict_users (auth_user_id) VALUES (${authUserId}) RETURNING *`;
  return user;
}

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await ensureUser(userId);

  const keys = await sql`
    SELECT k.id, k.key_prefix, k.name, k.daily_limit, k.created_at,
      (SELECT COUNT(*)::int FROM snapdict_api_usage WHERE key_id = k.id AND created_at >= CURRENT_DATE) as usage_today
    FROM snapdict_api_keys k
    WHERE k.user_id = ${user.id} AND k.revoked_at IS NULL
    ORDER BY k.created_at DESC
  `;

  return NextResponse.json({ keys });
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const user = await ensureUser(userId);
  const body = await req.json().catch(() => ({}));
  const name = body.name || 'Default';

  const rawKey = 'sd_' + randomBytes(16).toString('hex');
  const keyHash = createHash('sha256').update(rawKey).digest('hex');
  const keyPrefix = rawKey.slice(0, 11);

  await sql`
    INSERT INTO snapdict_api_keys (user_id, key_hash, key_prefix, name)
    VALUES (${user.id}, ${keyHash}, ${keyPrefix}, ${name})
  `;

  return NextResponse.json({ key: rawKey });
}
