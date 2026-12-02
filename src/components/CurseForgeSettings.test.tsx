import { afterEach, describe, expect, test } from "bun:test";
import { Window } from "happy-dom";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { SettingsProvider } from "@/lib/settings";
const dom = new Window({ url: "http://localhost/" });
Object.assign(globalThis, { window: dom, document: dom.document, localStorage: dom.localStorage, HTMLElement: dom.HTMLElement, Element: dom.Element, Node: dom.Node, Event: dom.Event, MouseEvent: dom.MouseEvent, HTMLInputElement: dom.HTMLInputElement, IS_REACT_ACT_ENVIRONMENT: true });
const { CurseForgeSettings, validCurseForgeKey } = await import("./CurseForgeSettings");
let root: Root | undefined;
async function setup(language: "en" | "zh" = "en") {
  localStorage.setItem("jmcl.settings.v1", JSON.stringify({ language }));
  const host = dom.document.createElement("div"); dom.document.body.append(host); root = createRoot(host as unknown as HTMLElement);
  await act(async () => root!.render(<SettingsProvider><CurseForgeSettings /></SettingsProvider>));
}
afterEach(async () => { await act(async () => root?.unmount()); root = undefined; dom.document.body.replaceChildren(); localStorage.clear(); });
describe("CurseForge settings unavailable notice", () => {
  test("accepts only the Core printable ASCII nonspace key bounds", () => {
    for (const value of ["", "a b", "\n", "密钥", "a".repeat(513)]) expect(validCurseForgeKey(value)).toBe(false);
    expect(validCurseForgeKey("a".repeat(512))).toBe(true);
  });
  test("removes API key input and explains launcher-provided key policy in English", async () => {
    await setup("en");
    expect(dom.document.querySelector("input")).toBeNull();
    expect(dom.document.querySelectorAll("button")).toHaveLength(0);
    expect(dom.document.body.textContent).toContain("CurseForge is temporarily unavailable");
    expect(dom.document.body.textContent).toContain("provided by the launcher");
  });
  test("renders Chinese CurseForge unavailable status without input controls", async () => {
    await setup("zh");
    expect(dom.document.querySelector("input")).toBeNull();
    expect(dom.document.body.textContent).toContain("CurseForge 暂不可用");
    expect(dom.document.body.textContent).toContain("启动器内置提供");
  });
});
