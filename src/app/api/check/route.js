import { runCheck } from "@/lib/checker";
import { startCron } from "@/lib/cronScheduler";

// Boot the cron the first time this module is loaded
startCron();

export async function POST() {
  try {
    const result = await runCheck();
    return Response.json({ ok: true, ...result });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
