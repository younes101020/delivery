import { db } from "@delivery/drizzle";
import { systemConfig } from "@delivery/drizzle/schema";
import { eq } from "drizzle-orm";
import { testClient } from "hono/testing";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import createApp from "@/lib/create-app";

import router from "../server-config.index";

let configId: number | undefined;
let originalMcpEnabled: boolean | undefined;
let createdConfig = false;

beforeEach(async () => {
  const [config] = await db
    .select({ id: systemConfig.id, mcpEnabled: systemConfig.mcpEnabled })
    .from(systemConfig)
    .limit(1);

  if (config) {
    configId = config.id;
    originalMcpEnabled = config.mcpEnabled;
    return;
  }

  const [insertedConfig] = await db
    .insert(systemConfig)
    .values({ mcpEnabled: true })
    .returning({ id: systemConfig.id });

  if (!insertedConfig)
    throw new Error("Unable to create MCP setting test configuration.");

  configId = insertedConfig.id;
  createdConfig = true;
});

afterEach(async () => {
  if (!configId)
    return;

  if (createdConfig) {
    await db.delete(systemConfig).where(eq(systemConfig.id, configId));
    createdConfig = false;
  }
  else if (originalMcpEnabled !== undefined) {
    await db
      .update(systemConfig)
      .set({ mcpEnabled: originalMcpEnabled })
      .where(eq(systemConfig.id, configId));
  }

  configId = undefined;
  originalMcpEnabled = undefined;
});

describe("server MCP configuration", () => {
  it("reads and updates the persisted MCP enabled setting", async () => {
    const client = testClient(createApp().route("/", router));

    const initialResponse = await client.serverconfig.$get();
    expect(initialResponse.status).toBe(200);
    await expect(initialResponse.json()).resolves.toMatchObject({
      mcpEnabled: originalMcpEnabled ?? true,
    });

    const updateResponse = await client.serverconfig.$patch({
      json: { mcpEnabled: false },
    });
    expect(updateResponse.status).toBe(200);

    const updatedResponse = await client.serverconfig.$get();
    expect(updatedResponse.status).toBe(200);
    await expect(updatedResponse.json()).resolves.toMatchObject({
      mcpEnabled: false,
    });
  });
});
