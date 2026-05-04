import { fetchAllJobs, filterTargetJobs } from "./jobFetcher";
import { loadSeenIds, saveSeenIds } from "./jobStore";
import { sendJobAlert } from "./mailer";

/**
 * Run one full check cycle.
 * Returns a summary object with the results.
 */
export async function runCheck() {
  const allJobs = await fetchAllJobs();
  const targeted = filterTargetJobs(allJobs);

  const seenIds = loadSeenIds();
  const newJobs = targeted.filter((j) => !seenIds.has(j.id));

  if (newJobs.length > 0) {
    await sendJobAlert(newJobs);
    newJobs.forEach((j) => seenIds.add(j.id));
    saveSeenIds(seenIds);
  }

  return {
    checkedAt: new Date().toISOString(),
    totalJobsOnSite: allJobs.length,
    targetedFound: targeted.length,
    newAlertsSent: newJobs.length,
    newJobs,
  };
}
