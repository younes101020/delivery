"use server";

import { client } from "@/app/_lib/client-http";
import { getSession } from "@/app/_lib/session";

export async function setMcpEnabled(enabled: boolean) {
  if (typeof enabled !== "boolean")
    throw new TypeError("MCP setting must be a boolean.");

  const session = await getSession();
  if (session?.user.role !== "owner")
    throw new Error("Only the instance owner can change MCP settings.");

  const http = await client();
  const response = await http.serverconfig.$patch({
    json: {
      mcpEnabled: enabled,
    },
  });

  if (response.status !== 200)
    throw new Error(`Unable to update MCP settings (${response.status}).`);
}
