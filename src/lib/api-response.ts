export async function readApiResponse<T>(response: Response, fallbackMessage: string): Promise<T> {
  const body = await response.text();
  let payload: any = null;

  if (body.trim()) {
    try {
      payload = JSON.parse(body);
    } catch {
      payload = null;
    }
  }

  if (!response.ok) {
    const message =
      payload?.error ||
      (body.trim() && !body.trim().startsWith('<') ? body.trim().slice(0, 180) : '') ||
      `${fallbackMessage} (HTTP ${response.status})`;
    throw new Error(message);
  }

  if (payload === null) {
    throw new Error(body.trim() ? 'The server returned an invalid response.' : 'The server returned an empty response.');
  }

  return payload as T;
}
