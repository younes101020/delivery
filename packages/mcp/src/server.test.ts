import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createMcpServer } from "./server.js";

describe("list_applications", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches applications from the jobs API with bearer authentication", async () => {
    const applications = [{ id: "app-1", name: "website" }];
    const fetchMock = vi.fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(Response.json({ mcpEnabled: true }))
      .mockResolvedValueOnce(Response.json(applications));
    vi.stubGlobal("fetch", fetchMock);

    const server = createMcpServer({
      apiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
    });
    const client = new Client({ name: "test-client", version: "1.0.0" });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await server.connect(serverTransport);
    await client.connect(clientTransport);

    const result = await client.callTool({ name: "list_applications" });

    expect(fetchMock).toHaveBeenCalledWith(
      new URL("/applications", "http://jobs.test"),
      { headers: { Authorization: "Bearer test-token" } },
    );
    expect(result.content).toEqual([
      { type: "text", text: JSON.stringify(applications, null, 2) },
    ]);

    await client.close();
    await server.close();
  });

  it("reports backend errors rather than returning an empty list", async () => {
    vi.stubGlobal("fetch", vi.fn<typeof globalThis.fetch>()
      .mockResolvedValueOnce(Response.json({ mcpEnabled: true }))
      .mockResolvedValueOnce(new Response(null, { status: 503 })));

    const server = createMcpServer({
      apiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
    });
    const client = new Client({ name: "test-client", version: "1.0.0" });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await server.connect(serverTransport);
    await client.connect(clientTransport);

    const result = await client.callTool({ name: "list_applications" });

    expect(result).toMatchObject({
      isError: true,
      content: [
        {
          type: "text",
          text: "Failed to list applications: backend returned HTTP 503",
        },
      ],
    });

    await client.close();
    await server.close();
  });

  it("registers the read-only backend tools and omits sensitive fields", async () => {
    const responses = new Map([
      ["/serverconfig", { mcpEnabled: true }],
      ["/applications", [{ id: "app-1", name: "website" }]],
      ["/databases", [{ id: "db-1", name: "primary", dbConnectionUri: "postgres://user:secret@db" }]],
      ["/deployments/jobs/ongoing", [{ id: "job-current", repoName: "website" }]],
      ["/deployments/jobs/previous", [{ id: "job-previous", repoName: "website", logs: "contains a secret" }]],
      ["/version", { version: "1.2.3", isLatest: true, isInProgress: false }],
    ]);
    const fetchMock = vi.fn<typeof globalThis.fetch>(async (input) => {
      const { pathname } = new URL(input.toString());
      const response = responses.get(pathname);
      if (!response)
        throw new Error(`Unexpected backend path: ${pathname}`);
      return Response.json(response);
    });
    vi.stubGlobal("fetch", fetchMock);

    const server = createMcpServer({
      apiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
    });
    const client = new Client({ name: "test-client", version: "1.0.0" });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await server.connect(serverTransport);
    await client.connect(clientTransport);

    const { tools } = await client.listTools();
    expect(tools.map(tool => tool.name)).toEqual([
      "list_applications",
      "list_databases",
      "list_ongoing_deployments",
      "list_previous_deployments",
      "get_delivery_version",
    ]);

    const databases = await client.callTool({ name: "list_databases" });
    expect(databases.content).toEqual([
      { type: "text", text: JSON.stringify([{ id: "db-1", name: "primary" }], null, 2) },
    ]);

    const previousDeployments = await client.callTool({ name: "list_previous_deployments" });
    expect(previousDeployments.content).toEqual([
      { type: "text", text: JSON.stringify([{ id: "job-previous", repoName: "website" }], null, 2) },
    ]);

    await expect(client.callTool({ name: "list_ongoing_deployments" })).resolves.toMatchObject({
      content: [
        {
          type: "text",
          text: JSON.stringify([{ id: "job-current", repoName: "website" }], null, 2),
        },
      ],
    });
    await expect(client.callTool({ name: "get_delivery_version" })).resolves.toMatchObject({
      content: [
        {
          type: "text",
          text: JSON.stringify({ version: "1.2.3", isLatest: true, isInProgress: false }, null, 2),
        },
      ],
    });

    expect(fetchMock).toHaveBeenCalledTimes(8);
    expect(fetchMock.mock.calls.map(([url]) => new URL(url.toString()).pathname)).toEqual([
      "/serverconfig",
      "/databases",
      "/serverconfig",
      "/deployments/jobs/previous",
      "/serverconfig",
      "/deployments/jobs/ongoing",
      "/serverconfig",
      "/version",
    ]);
    expect(fetchMock.mock.calls.every(([, options]) => new Headers(options?.headers).get("Authorization") === "Bearer test-token")).toBe(true);

    await client.close();
    await server.close();
  });

  it("blocks tool calls when MCP is disabled", async () => {
    const fetchMock = vi.fn<typeof globalThis.fetch>().mockResolvedValue(Response.json({ mcpEnabled: false }));
    vi.stubGlobal("fetch", fetchMock);

    const server = createMcpServer({
      apiBaseUrl: "http://jobs.test",
      bearerToken: "test-token",
    });
    const client = new Client({ name: "test-client", version: "1.0.0" });
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();

    await server.connect(serverTransport);
    await client.connect(clientTransport);

    const result = await client.callTool({ name: "list_applications" });

    expect(result).toMatchObject({
      isError: true,
      content: [
        {
          type: "text",
          text: "MCP is disabled for this Delivery instance",
        },
      ],
    });
    expect(fetchMock).toHaveBeenCalledOnce();
    const request = fetchMock.mock.calls[0]?.[0];
    if (!request)
      throw new Error("The MCP setting endpoint was not checked.");
    expect(new URL(request.toString()).pathname).toBe("/serverconfig");

    await client.close();
    await server.close();
  });
});
