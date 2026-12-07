import { getDictionary } from "@delivery/i18n/server";
import { notFound } from "next/navigation";

import { PageDescription } from "@/app/_components/ui/page-description";
import { PageTitle } from "@/app/_components/ui/page-title";
import { client } from "@/app/_lib/client-http";
import { getCurrentLocale } from "@/app/_lib/locale";
import { getSession } from "@/app/_lib/session";

import { McpSettings } from "./_components/mcp-settings";

export const dynamic = "force-dynamic";

export default async function McpSettingsPage() {
  const session = await getSession();
  if (session?.user.role !== "owner")
    notFound();

  const http = await client();
  const response = await http.serverconfig.$get();

  if (response.status !== 200)
    throw new Error(`Unable to load MCP settings (${response.status}).`);

  const configuration = await response.json();
  const { settings } = await getDictionary(await getCurrentLocale());

  return (
    <section className="p-5 bg-background/50 border">
      <PageTitle>{settings.mcp.title}</PageTitle>
      <PageDescription>{settings.mcp.description}</PageDescription>
      <div className="mt-8">
        <McpSettings initialEnabled={configuration.mcpEnabled} />
      </div>
    </section>
  );
}
