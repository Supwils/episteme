import { describe, expect, it, vi } from "vitest";
import { loadTimelineDetail } from "../timeline-detail-loader";

describe("history timeline details", () => {
  it("retries a failed era load when the reader opens the same real event again", async () => {
    const unavailable = vi.fn(() => {
      throw new Error("Timeline detail temporarily unavailable");
    });
    vi.doMock("@/content/human-history/data/generated/timeline-details-modern.js", unavailable);
    try {
      await expect(loadTimelineDetail("modern", "辛亥革命")).rejects.toMatchObject({
        cause: { message: "Timeline detail temporarily unavailable" },
      });
      expect(unavailable).toHaveBeenCalledTimes(1);
    } finally {
      vi.doUnmock("@/content/human-history/data/generated/timeline-details-modern.js");
    }

    const recovered = await loadTimelineDetail("modern", "辛亥革命");
    expect(recovered?.detail?.pages?.[0]?.title).toBe("1911年10月10日：武昌首义");
    await expect(loadTimelineDetail("modern", "辛亥革命")).resolves.toBe(recovered);
  });
});
