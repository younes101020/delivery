import { createMcpApi } from "@delivery/api/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

interface ServerConfig {
  apiBaseUrl: string;
  bearerToken: string;
}

export function createMcpServer({ apiBaseUrl, bearerToken }: ServerConfig) {
  const api = createMcpApi({
    jobsApiBaseUrl: apiBaseUrl,
    bearerToken,
  });
  const server = new McpServer({
    name: "delivery",
    version: "1.0.0",
  });

  server.registerTool(
    "list_applications",
    {
      description: "List applications deployed on this Delivery instance.",
    },
    async () => jsonToolResult(await api.listApplications()),
  );

  server.registerTool(
    "list_databases",
    {
      description: "List databases without exposing their connection URIs.",
    },
    async () => jsonToolResult(await api.listDatabases()),
  );

  server.registerTool(
    "list_ongoing_deployments",
    {
      description: "List deployments that are currently in progress.",
    },
    async () => jsonToolResult(await api.listOngoingDeployments()),
  );

  server.registerTool(
    "list_previous_deployments",
    {
      description: "List completed deployments without exposing their logs.",
    },
    async () => jsonToolResult(await api.listPreviousDeployments()),
  );

  server.registerTool(
    "get_delivery_version",
    {
      description: "Get the Delivery instance version and update status.",
    },
    async () => jsonToolResult(await api.getDeliveryVersion()),
  );

  return server;
}

function jsonToolResult(result: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}
