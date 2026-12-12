import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.doUnmock("../force-layout");
  vi.resetModules();
  vi.unstubAllGlobals();
});

function workerScope() {
  const scope = {
    postMessage: vi.fn(),
    close: vi.fn(),
    onmessage: null as ((event: MessageEvent) => unknown) | null,
  };
  vi.stubGlobal("self", scope);
  return scope;
}

const request = new MessageEvent("message", {
  data: { type: "run", id: 7, nodes: [], edges: [] },
});

it("releases the one-shot layout worker after delivering the matching result", async () => {
  const scope = workerScope();
  await import("../force-layout.worker");
  await scope.onmessage!(request);
  expect(scope.postMessage).toHaveBeenCalledWith({ type: "result", id: 7, positions: [] });
  expect(scope.close).toHaveBeenCalledOnce();
  expect(scope.close.mock.invocationCallOrder[0]).toBeGreaterThan(
    scope.postMessage.mock.invocationCallOrder[0]!
  );
});

it("surfaces a layout error to the worker's native error handler", async () => {
  const scope = workerScope();
  vi.doMock("../force-layout", () => ({
    ForceLayout: class {
      runToStability() {
        throw new Error("layout unavailable");
      }
    },
  }));
  await import("../force-layout.worker");
  // EventTarget reports thrown errors, but ignores promises returned by listeners.
  expect(() => {
    const returned = scope.onmessage!(request);
    if (returned instanceof Promise) void returned.catch(() => {});
  }).toThrow("layout unavailable");
});
