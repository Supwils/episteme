// @vitest-environment happy-dom
import { cleanup, renderHook } from "@testing-library/react";
import { ReadonlyURLSearchParams } from "next/navigation";
import { afterEach, describe, expect, it } from "vitest";
import { KNOWLEDGE_FRONTIER_STATUS_META } from "@/lib/knowledge-frontier";
import { useGraphSelection } from "../useGraphSelection";

afterEach(cleanup);

describe("graph frontier query boundary", () => {
  it.each(["constructor", "__proto__", "toString", "invalid"])(
    "rejects inherited or unknown status %s",
    (status) => {
      const params = new ReadonlyURLSearchParams(`frontier=${status}`);
      const { result } = renderHook(() => useGraphSelection([], params));
      expect(result.current.requestedFrontierStatus).toBeNull();
    }
  );

  it.each(Object.keys(KNOWLEDGE_FRONTIER_STATUS_META))("accepts registered status %s", (status) => {
    const params = new ReadonlyURLSearchParams(`frontier=${status}`);
    const { result } = renderHook(() => useGraphSelection([], params));
    expect(result.current.requestedFrontierStatus).toBe(status);
  });
});
