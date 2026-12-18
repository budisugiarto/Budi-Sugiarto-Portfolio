import { NextRequest, NextResponse } from 'next/server';

const SHORTCODE_PATTERN = /^[A-Za-z0-9_-]{5,30}$/;
const REQUEST_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (compatible; PortfolioEmbedPreview/1.0)',
  Accept: 'text/html,application/xhtml+xml',
};

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&#([0-9]+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)));
}

async function fetchInstagramEmbedData(shortcode: string) {
  const embedUrl = `https://www.instagram.com/p/${shortcode}/embed/captioned/`;
  const response = await fetch(embedUrl, {
    headers: REQUEST_HEADERS,
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Instagram embed fetch failed with ${response.status}`);
  }

  const html = await response.text();
  const imgMatch = html.match(/<img[^>]+class="EmbeddedMediaImage"[^>]+src="([^"]+)"/i);
  const imageUrl = imgMatch?.[1] ? decodeHtmlEntities(imgMatch[1]) : null;

  const userMatch = html.match(/<span class="UsernameText"[^>]*>([\s\S]*?)<\/span>/i);
  const username = userMatch?.[1]
    ? decodeHtmlEntities(userMatch[1].replace(/<[^>]+>/g, '').trim())
    : null;

  const captionMatch = html.match(/<div class="Caption"[^>]*>([\s\S]*?)<\/div>/i);
  const rawCaption = captionMatch?.[1]
    ? decodeHtmlEntities(captionMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
    : null;

  const caption =
    rawCaption && username && rawCaption.startsWith(username)
      ? rawCaption.slice(username.length).trim()
      : rawCaption;

  return {
    shortcode,
    postUrl: `https://www.instagram.com/p/${shortcode}/`,
    username,
    caption,
    imageUrl,
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code')?.trim() ?? '';
  const mode = searchParams.get('mode') === 'image' ? 'image' : 'meta';

  if (!SHORTCODE_PATTERN.test(code)) {
    return NextResponse.json({ error: 'Invalid Instagram shortcode' }, { status: 400 });
  }

  try {
    const data = await fetchInstagramEmbedData(code);

    if (mode === 'image') {
      if (!data.imageUrl) {
        return NextResponse.json({ error: 'Poster image not found' }, { status: 404 });
      }

      const imgRes = await fetch(data.imageUrl, {
        headers: { 'User-Agent': REQUEST_HEADERS['User-Agent'] },
        next: { revalidate: 3600 },
      });

      if (!imgRes.ok) {
        return NextResponse.json({ error: 'Failed to load upstream image' }, { status: 502 });
      }

      const contentType = imgRes.headers.get('content-type') ?? 'image/webp';
      if (!contentType.startsWith('image/')) {
        return NextResponse.json({ error: 'Invalid media type' }, { status: 502 });
      }

      const buffer = await imgRes.arrayBuffer();
      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    return NextResponse.json(
      {
        shortcode: data.shortcode,
        postUrl: data.postUrl,
        username: data.username,
        caption: data.caption,
        thumbnailUrl: data.imageUrl ? `/api/instagram-card?code=${data.shortcode}&mode=image` : null,
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      },
    );
  } catch {
    return NextResponse.json({ error: 'Unable to reach Instagram preview' }, { status: 502 });
  }
}
