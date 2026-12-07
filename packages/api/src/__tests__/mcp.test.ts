import { describe, expect, it, vi } from "vitest";

import { createMcpApi } from "../mcp/index.js";

describe("mcp API", () => {
  it("lists applications from the jobs API with bearer authentication", async () => {
    const applications = [{ id: "app-1", name: "website" }];
    const fetch = createEnabledFetch(Response.json(applications));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listApplications()).resolves.toEqual(applications);
    expect(fetch).toHaveBeenNthCalledWith(
      1,
      new URL("/serverconfig", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      new URL("/applications", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });

  it("throws when the jobs API responds with an error", async () => {
    const fetch = createEnabledFetch(new Response(null, { status: 503 }));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listApplications()).rejects.toThrow(
      "Failed to list applications: backend returned HTTP 503",
    );
  });

  it("throws when the jobs API response is not a list", async () => {
    const fetch = createEnabledFetch(Response.json({ applications: [] }));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listApplications()).rejects.toThrow(
      "Failed to list applications: backend response was not a list",
    );
  });

  it("lists databases without exposing connection URIs", async () => {
    const fetch = createEnabledFetch(Response.json([
      { id: "db-1", name: "primary", dbConnectionUri: "postgres://user:secret@db" },
    ]));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listDatabases()).resolves.toEqual([
      { id: "db-1", name: "primary" },
    ]);
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      new URL("/databases", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });

  it("lists ongoing deployments", async () => {
    const deployments = [{ id: "job-1", repoName: "website" }];
    const fetch = createEnabledFetch(Response.json(deployments));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listOngoingDeployments()).resolves.toEqual(deployments);
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      new URL("/deployments/jobs/ongoing", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });

  it("lists previous deployments without exposing their logs", async () => {
    const fetch = createEnabledFetch(Response.json([
      { id: "job-1", repoName: "website", logs: "contains a secret" },
    ]));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listPreviousDeployments()).resolves.toEqual([
      { id: "job-1", repoName: "website" },
    ]);
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      new URL("/deployments/jobs/previous", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });

  it("gets the Delivery version", async () => {
    const version = { version: "1.2.3", isLatest: true, isInProgress: false };
    const fetch = createEnabledFetch(Response.json(version));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.getDeliveryVersion()).resolves.toEqual(version);
    expect(fetch).toHaveBeenNthCalledWith(
      2,
      new URL("/version", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });

  it("does not call an MCP tool endpoint when MCP is disabled", async () => {
    const fetch = vi.fn<typeof globalThis.fetch>().mockResolvedValue(Response.json({ mcpEnabled: false }));
    const api = createMcpApi({
      jobsApiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
      fetch,
    });

    await expect(api.listApplications()).rejects.toThrow("MCP is disabled for this Delivery instance");
    expect(fetch).toHaveBeenCalledOnce();
    expect(fetch).toHaveBeenCalledWith(
      new URL("/serverconfig", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
  });
});

function createEnabledFetch(response: Response) {
  return vi.fn<typeof globalThis.fetch>()
    .mockResolvedValueOnce(Response.json({ mcpEnabled: true }))
    .mockResolvedValueOnce(response);
}
