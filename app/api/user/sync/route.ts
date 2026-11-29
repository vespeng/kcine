import { Redis } from '@upstash/redis/cloudflare';
import { NextRequest, NextResponse } from 'next/server';
import { authenticationRequiredResponse } from '@/lib/server/api-responses';
import { getRuntimeEnvValue, getServerSession } from '@/lib/server/auth';

// Ensure this line appears only once in the entire file
export const runtime = 'edge';

let cachedRedis: Redis | null | undefined;

// 运行时变量在模块顶层不可见，须按请求读取后再创建客户端
function getRedis(): Redis | null {
  if (cachedRedis !== undefined) return cachedRedis;
  const url = getRuntimeEnvValue('UPSTASH_REDIS_REST_URL');
  const token = getRuntimeEnvValue('UPSTASH_REDIS_REST_TOKEN');
  cachedRedis = url && token ? new Redis({ url, token }) : null;
  return cachedRedis;
}

export async function GET(request: NextRequest) {
  const session = await getServerSession(request);
  const profileId = session?.profileId;
  
  if (!profileId) {
    return authenticationRequiredResponse();
  }

  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ success: true, data: null });
  }

  try {
    const data = await redis.get(`user:sync:${profileId}`);
    return NextResponse.json({ 
      success: true, 
      data: data || { history: [], favorites: [] } 
    });
  } catch (error) {
    console.error('Redis Get Error:', error);
    return NextResponse.json({ error: 'Failed to fetch sync data' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(request);
  const profileId = session?.profileId;
  
  if (!profileId) {
    return authenticationRequiredResponse();
  }

  const redis = getRedis();
  if (!redis) {
    return NextResponse.json({ success: true });
  }

  try {
    const body = await request.json();
    const { history, favorites } = body;

    await redis.set(`user:sync:${profileId}`, { history, favorites });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Redis Set Error:', error);
    return NextResponse.json({ error: 'Failed to save sync data' }, { status: 500 });
  }
}
