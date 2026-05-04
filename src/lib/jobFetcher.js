const WORKABLE_API = "https://apply.workable.com/api/v3/accounts/devsinc-17/jobs";

const HEADERS = {
  "Content-Type": "application/json",
  Origin: "https://apply.workable.com",
};

/**
 * Fetch ALL jobs from the Devsinc Workable endpoint using cursor pagination.
 * @returns {Promise<Array<{id: string, title: string, city: string, published: string, url: string}>>}
 */
export async function fetchAllJobs() {
  const jobs = [];
  let token = null;

  do {
    const body = token ? { token } : {};

    const res = await fetch(WORKABLE_API, {
      method: "POST",
      headers: HEADERS,
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`Workable API error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    for (const job of data.results ?? []) {
      jobs.push({
        id: job.id,
        title: job.title,
        city: job.location?.city ?? "Remote",
        published: job.published,
        url: `https://apply.workable.com/devsinc-17/j/${job.shortcode ?? job.id}/`,
      });
    }

    token = data.nextPage ?? null;
  } while (token !== null);

  return jobs;
}

/**
 * Filter jobs that match "associate software engineer" (case-insensitive).
 * @param {Array} jobs
 * @returns {Array}
 */
export function filterTargetJobs(jobs) {
  return jobs.filter(
    (j) =>
      j.title.toLowerCase().includes("associate software engineer") &&
      j.city.toLowerCase().includes("lahore")
  );
}
