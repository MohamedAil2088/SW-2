export const dynamic = 'force-dynamic';
const BACKEND_URL = 'http://127.0.0.1:8080';

export async function GET() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/products`);
    if (!res.ok) throw new Error('Backend failed');
    const data = await res.json();
    return Response.json(data);
  } catch (err) {
    return Response.json({ error: 'Failed to connect to backend' }, { status: 503 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${BACKEND_URL}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Failed');
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: 'Failed' }, { status: 503 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${BACKEND_URL}/api/products/${body.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('Failed');
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: 'Failed' }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${BACKEND_URL}/api/products/${body.id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed');
    return new Response(null, { status: 204 });
  } catch {
    return Response.json({ error: 'Failed' }, { status: 503 });
  }
}
