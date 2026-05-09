const BACKEND_URL = 'http://127.0.0.1:8080';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const res = await fetch(`${BACKEND_URL}/api/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return Response.json({ message: data.message || 'Registration failed' }, { status: res.status });
    }

    return Response.json(data, { status: 200 });
  } catch (err: any) {
    console.error('Register proxy error:', err);
    return Response.json({ message: 'Failed to connect to backend server' }, { status: 503 });
  }
}
