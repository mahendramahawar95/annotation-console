export async function streamSummary(
  taskId: string,
  signal: AbortSignal,
  onChunk: (chunk: string) => void,
): Promise<void> {
  const response = await fetch(
    `http://localhost:4000/api/tasks/${taskId}/summary`,
    {
      signal,
    },
  );

  if (!response.body) {
    throw new Error("No response body");
  }

  const reader = response.body.getReader();

  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();

    if (done) {
      break;
    }

    const text = decoder.decode(value);

    const events = text.split("\n\n").filter(Boolean);

    for (const event of events) {
      if (!event.startsWith("data:")) continue;

      const json = event.replace("data:", "");

      try {
        onChunk(JSON.parse(json));
      } catch {
        //
      }
    }
  }
}
