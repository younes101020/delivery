# @delivery/mcp

An MCP server for Delivery. It runs over stdio and exposes read-only tools for
applications, databases, deployments, and Delivery version information:

- `list_applications`
- `list_databases` (connection URIs are omitted)
- `list_ongoing_deployments`
- `list_previous_deployments` (deployment logs are omitted)
- `get_delivery_version`

Set `JOBS_API_BASEURL` to the jobs API base URL and `JOBS_BEARER_TOKEN` to the
jobs API bearer token. Build the package and its workspace dependencies with
`pnpm exec turbo run build --filter=@delivery/mcp`, then start it with
`pnpm --filter @delivery/mcp start`. During development, run
`pnpm exec turbo run dev --filter=@delivery/mcp`. Configure your MCP client to
launch the package with these environment variables.
