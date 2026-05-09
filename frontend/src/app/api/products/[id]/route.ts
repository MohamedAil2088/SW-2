const BACKEND_URL = 'http://127.0.0.1:8080';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return Response.json({ error: 'Product not found' }, { status: 404 });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: 'Failed to connect to backend' }, { status: 503 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: 'Failed to connect to backend' }, { status: 503 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await fetch(`${BACKEND_URL}/api/products/${id}`, { method: 'DELETE' });
    return new Response(null, { status: 204 });
  } catch {
    return Response.json({ error: 'Failed to connect to backend' }, { status: 503 });
  }
}
