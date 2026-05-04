import { loadSeenIds } from "@/lib/jobStore";

export async function GET() {
  try {
    const ids = loadSeenIds();
    return Response.json({ ok: true, seenCount: ids.size, seenIds: [...ids] });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
