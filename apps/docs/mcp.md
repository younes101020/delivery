# MCP server

Delivery includes a read-only [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) server. It uses the stdio transport and lets MCP clients query information from a Delivery instance.

## Requirements

- The MCP server must be able to reach your Delivery jobs API.
- Set `JOBS_API_BASEURL` to the base URL of the jobs API.
- Set `JOBS_BEARER_TOKEN` to the bearer token configured for that jobs API.
- An instance owner must enable MCP in **Settings → MCP**. Calls are rejected while MCP is disabled.

The MCP package is currently part of the Delivery monorepo and is not published as a standalone package. Build and run it from a monorepo checkout.

## Build

From the repository root, install the workspace dependencies and build the MCP package with its workspace dependencies:

```bash
pnpm install
pnpm exec turbo run build --filter=@delivery/mcp
```

## Configure an MCP client

Configure your MCP client to launch the built `packages/mcp/dist/index.js` entry point. For clients that use an `mcpServers` JSON configuration, add an entry like this and replace the example values with your own:

```json
{
  "mcpServers": {
    "delivery": {
      "command": "node",
      "args": ["/absolute/path/to/delivery/packages/mcp/dist/index.js"],
      "env": {
        "JOBS_API_BASEURL": "https://delivery-jobs.example.com",
        "JOBS_BEARER_TOKEN": "your-jobs-bearer-token"
      }
    }
  }
}
```

Keep the bearer token private. The API URL must be reachable from the environment where the MCP client launches the server. Restart the MCP client after changing its configuration.

You can also start the server directly from the repository root:

```bash
JOBS_API_BASEURL="https://delivery-jobs.example.com" \
JOBS_BEARER_TOKEN="your-jobs-bearer-token" \
pnpm --filter @delivery/mcp start
```

## Available tools

| Tool | Description |
| --- | --- |
| `list_applications` | List applications deployed on the instance. |
| `list_databases` | List databases. Connection URIs are omitted. |
| `list_ongoing_deployments` | List deployments currently in progress. |
| `list_previous_deployments` | List completed deployments. Deployment logs are omitted. |
| `get_delivery_version` | Get the instance version and update status. |
