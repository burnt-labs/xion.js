import { createRequire } from "node:module";
import React from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("react-native", () => ({
  Modal: "div",
  Pressable: ({ children }: { children?: React.ReactNode }) => (
    <button>{children}</button>
  ),
  StyleSheet: { create: <T,>(styles: T): T => styles },
  Text: ({ children }: { children?: React.ReactNode }) => (
    <span>{children}</span>
  ),
  View: "div",
}));

vi.mock("@react-native-async-storage/async-storage", () => ({
  default: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() },
}));
vi.mock("expo-linking", () => ({ createURL: vi.fn(), parse: vi.fn() }));
vi.mock("expo-web-browser", () => ({ openAuthSessionAsync: vi.fn() }));

import { IframeController } from "@burnt-labs/abstraxion-js";
import { AbstraxionContext } from "../AbstraxionContext";
import { AbstraxionEmbed } from "../AbstraxionEmbed";

// The component's JSX is compiled with the classic runtime in tests.
(globalThis as { React?: typeof React }).React = React;

// The embed loads react-native-webview with require(), which vi.mock does not
// intercept, so put a stub in the require cache.
const nodeRequire = createRequire(import.meta.url);
const webViewPath = nodeRequire.resolve("react-native-webview");
nodeRequire.cache[webViewPath] = {
  id: webViewPath,
  filename: webViewPath,
  loaded: true,
  exports: { WebView: () => null },
} as unknown as NodeModule;

const controller = Object.assign(Object.create(IframeController.prototype), {
  getTransportStrategy: () => null,
  subscribeApproval: () => () => undefined,
}) as IframeController;

function renderLabel(embed: React.ReactElement) {
  const { container } = render(
    <AbstraxionContext.Provider
      value={
        {
          controller,
          isConnected: false,
          isConnecting: false,
          isDisconnected: true,
          abstraxionError: "",
          login: vi.fn(),
        } as unknown as React.ContextType<typeof AbstraxionContext>
      }
    >
      {embed}
    </AbstraxionContext.Provider>,
  );
  return container.querySelector("button")?.textContent;
}

describe("AbstraxionEmbed login label", () => {
  afterEach(cleanup);

  it('is "Sign in with Verona" when no loginLabel is set', () => {
    expect(renderLabel(<AbstraxionEmbed />)).toBe("Sign in with Verona");
  });

  it("is the app's own loginLabel when one is set", () => {
    expect(renderLabel(<AbstraxionEmbed loginLabel="Log in to Acme" />)).toBe(
      "Log in to Acme",
    );
  });
});
