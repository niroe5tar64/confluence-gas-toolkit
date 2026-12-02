import { describe, expect, it } from "bun:test";
import { SLACK_ROUTE } from "./slack-routes";

describe("SLACK_ROUTE", () => {
  it("confluenceUpdateNotifyJob のルートが定義されている", () => {
    expect(SLACK_ROUTE.confluenceUpdateNotifyJob).toBe("update-notify");
  });

  it("confluenceCreateNotifyJob のルートが定義されている", () => {
    expect(SLACK_ROUTE.confluenceCreateNotifyJob).toBe("create-notify");
  });

  it("すべての値がClientKeyの有効な値である", () => {
    const validClientKeys = ["update-notify", "create-notify"];
    for (const value of Object.values(SLACK_ROUTE)) {
      expect(validClientKeys).toContain(value);
    }
  });
});
