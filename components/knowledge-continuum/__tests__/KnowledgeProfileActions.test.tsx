// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { KnowledgeProfileActions } from "../KnowledgeProfileActions";

const profile = {
  version: 1 as const,
  entries: [{ nodeId: "cosmology:stellar-evolution", confirmedAt: "2026-11-25T00:00:00Z" }],
};

function selectPendingFile() {
  let finish!: (value: string) => void;
  const file = new File(["waiting"], "profile.json");
  Object.defineProperty(file, "text", {
    value: () => new Promise<string>((resolve) => (finish = resolve)),
  });
  fireEvent.change(screen.getByLabelText("导入知识档案 JSON"), {
    target: { files: [file] },
  });
  return () => act(async () => finish(JSON.stringify(profile)));
}

afterEach(cleanup);

describe("knowledge profile import", () => {
  it("does not restore a pending backup after the reader explicitly clears the profile", async () => {
    const onImport = vi.fn();
    const onReset = vi.fn();
    render(
      <KnowledgeProfileActions
        profile={profile}
        knownNodes={[]}
        onImport={onImport}
        onReset={onReset}
      />
    );
    const finish = selectPendingFile();
    fireEvent.click(screen.getByRole("button", { name: "清空档案" }));
    fireEvent.click(screen.getByRole("button", { name: "确认清空" }));
    expect(onReset).toHaveBeenCalledOnce();
    await finish();
    expect(onImport).not.toHaveBeenCalled();

    const finishCurrent = selectPendingFile();
    await finishCurrent();
    expect(onImport.mock.calls).toEqual([[profile]]);
  });

  it("drops the pending backup when the controls unmount", async () => {
    const onImport = vi.fn();
    const { unmount } = render(
      <KnowledgeProfileActions
        profile={profile}
        knownNodes={[]}
        onImport={onImport}
        onReset={vi.fn()}
      />
    );
    const finish = selectPendingFile();
    unmount();
    await finish();
    expect(onImport).not.toHaveBeenCalled();
  });
});

it("explains the size limit before importing a large valid JSON file", async () => {
  const onImport = vi.fn();
  render(
    <KnowledgeProfileActions
      knownNodes={[]}
      profile={profile}
      onImport={onImport}
      onReset={vi.fn()}
    />
  );
  const largeFile = new File([" ".repeat(1_000_000) + "{}"], "profile.json");
  fireEvent.change(screen.getByLabelText("导入知识档案 JSON"), { target: { files: [largeFile] } });
  expect((await screen.findByRole("alert")).textContent).toContain("1 MB");
  expect(onImport).not.toHaveBeenCalled();
});
