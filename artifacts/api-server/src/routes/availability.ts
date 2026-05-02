import { Router, type IRouter } from "express";
import { logger } from "../lib/logger";

const router: IRouter = Router();

interface BookedPeriod {
  start: string;
  end: string;
  summary?: string;
}

interface CacheEntry {
  data: BookedPeriod[];
  fetchedAt: number;
}

let cache: CacheEntry | null = null;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function parseIcal(text: string): BookedPeriod[] {
  const events: BookedPeriod[] = [];
  const parts = text.split("BEGIN:VEVENT").slice(1);

  for (const block of parts) {
    const startMatch = block.match(/DTSTART(?:;[^:\r\n]*)?:(\d{8})/);
    const endMatch = block.match(/DTEND(?:;[^:\r\n]*)?:(\d{8})/);
    const summaryMatch = block.match(/SUMMARY:([^\r\n]+)/);

    if (startMatch && endMatch) {
      const fmt = (d: string) =>
        `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
      events.push({
        start: fmt(startMatch[1]),
        end: fmt(endMatch[1]),
        summary: summaryMatch ? summaryMatch[1].trim() : undefined,
      });
    }
  }

  return events;
}

async function fetchAvailability(): Promise<BookedPeriod[]> {
  const icalUrl = process.env["ICAL_URL"];

  if (!icalUrl) {
    logger.warn("ICAL_URL env var not set — returning empty availability");
    return [];
  }

  const res = await fetch(icalUrl, {
    headers: { "User-Agent": "OachkatzlWebsite/1.0" },
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) {
    throw new Error(`iCal fetch failed: ${res.status} ${res.statusText}`);
  }

  const text = await res.text();
  return parseIcal(text);
}

router.get("/availability", async (req, res) => {
  try {
    const now = Date.now();

    if (cache && now - cache.fetchedAt < CACHE_TTL_MS) {
      res.setHeader("X-Cache", "HIT");
      res.json({ bookedPeriods: cache.data });
      return;
    }

    const data = await fetchAvailability();
    cache = { data, fetchedAt: now };

    res.setHeader("X-Cache", "MISS");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.json({ bookedPeriods: data });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch availability");
    res.status(502).json({ error: "Could not fetch availability data" });
  }
});

export default router;
