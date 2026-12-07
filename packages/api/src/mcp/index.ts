export interface McpApiConfig {
  jobsApiBaseUrl: string;
  bearerToken: string;
  fetch?: typeof globalThis.fetch;
}

export function createMcpApi({ jobsApiBaseUrl, bearerToken, fetch: fetchImplementation = globalThis.fetch }: McpApiConfig) {
  return {
    async listApplications(): Promise<unknown[]> {
      await assertMcpEnabled();
      return fetchJsonArray("/applications", "applications");
    },
    async listDatabases(): Promise<Record<string, unknown>[]> {
      await assertMcpEnabled();
      const databases = await fetchJsonArray("/databases", "databases");
      return omitFields(databases, ["dbConnectionUri"], "databases");
    },
    async listOngoingDeployments(): Promise<unknown[]> {
      await assertMcpEnabled();
      return fetchJsonArray("/deployments/jobs/ongoing", "ongoing deployments");
    },
    async listPreviousDeployments(): Promise<Record<string, unknown>[]> {
      await assertMcpEnabled();
      const deployments = await fetchJsonArray("/deployments/jobs/previous", "previous deployments");
      return omitFields(deployments, ["logs"], "previous deployments");
    },
    async getDeliveryVersion(): Promise<Record<string, unknown>> {
      await assertMcpEnabled();
      const resource = "Delivery version";
      const response = await fetchImplementation(new URL("/version", jobsApiBaseUrl), {
        headers: {
          Authorization: `Bearer ${bearerToken}`,
        },
      });

      if (!response.ok)
        throw new Error(`Failed to get ${resource}: backend returned HTTP ${response.status}`);

      const version: unknown = await response.json();

      if (!isRecord(version))
        throw new TypeError(`Failed to get ${resource}: backend response was not an object`);

      return version;
    },
  };

  async function assertMcpEnabled() {
    const response = await fetchImplementation(new URL("/serverconfig", jobsApiBaseUrl), {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
      },
    });

    if (!response.ok)
      throw new Error(`Failed to check MCP availability: backend returned HTTP ${response.status}`);

    const configuration: unknown = await response.json();

    if (!isRecord(configuration) || typeof configuration.mcpEnabled !== "boolean")
      throw new TypeError("Failed to check MCP availability: backend response did not include the MCP setting");

    if (!configuration.mcpEnabled)
      throw new Error("MCP is disabled for this Delivery instance");
  }

  async function fetchJsonArray(path: string, resource: string): Promise<unknown[]> {
    const response = await fetchImplementation(new URL(path, jobsApiBaseUrl), {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
      },
    });

    if (!response.ok)
      throw new Error(`Failed to list ${resource}: backend returned HTTP ${response.status}`);

    const result: unknown = await response.json();

    if (!Array.isArray(result))
      throw new TypeError(`Failed to list ${resource}: backend response was not a list`);

    return result;
  }
}

function omitFields(items: unknown[], omittedFields: string[], resource: string): Record<string, unknown>[] {
  return items.map((item) => {
    if (!isRecord(item))
      throw new TypeError(`Failed to list ${resource}: backend response contained an invalid item`);

    const safeItem = { ...item };
    for (const field of omittedFields)
      delete safeItem[field];

    return safeItem;
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
