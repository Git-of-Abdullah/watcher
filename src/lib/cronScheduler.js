import cron from "node-cron";
import { runCheck } from "./checker";

let started = false;

/**
 * Start the cron job (only once per process lifetime).
 * Reads POLL_INTERVAL_MINUTES from env (default: 30).
 */
export function startCron() {
  if (started) return;
  started = true;

  const minutes = parseInt(process.env.POLL_INTERVAL_MINUTES ?? "30", 10);
  // node-cron expression: every N minutes
  const expression = `*/${minutes} * * * *`;

  console.log(`[monitor] Cron started — checking every ${minutes} minute(s)`);

  cron.schedule(expression, async () => {
    console.log("[monitor] Running scheduled check…");
    try {
      const result = await runCheck();
      console.log(
        `[monitor] Check done — ${result.newAlertsSent} new alert(s) sent`
      );
    } catch (err) {
      console.error("[monitor] Check failed:", err.message);
    }
  });
}
