"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { Label } from "@/app/_components/ui/label";
import { Switch } from "@/app/_components/ui/switch";
import { useSettingsDictionary } from "@/app/_ctx/resources-dictionary";

import { setMcpEnabled } from "../actions";

interface McpSettingsProps {
  initialEnabled: boolean;
}

export function McpSettings({ initialEnabled }: McpSettingsProps) {
  const labels = useSettingsDictionary().mcp;
  const [enabled, setEnabled] = useState(initialEnabled);
  const [pending, startTransition] = useTransition();

  function handleChange(nextEnabled: boolean) {
    const previousEnabled = enabled;
    setEnabled(nextEnabled);

    startTransition(async () => {
      try {
        await setMcpEnabled(nextEnabled);
        toast.success(nextEnabled ? labels.enabledToast : labels.disabledToast);
      }
      catch (error) {
        setEnabled(previousEnabled);
        toast.error(error instanceof Error ? error.message : labels.updateError);
      }
    });
  }

  return (
    <div className="flex items-center justify-between gap-6 rounded-lg border p-4">
      <div className="space-y-1">
        <Label htmlFor="mcp-enabled">{labels.toggleLabel}</Label>
        <p className="text-sm text-muted-foreground">
          {enabled ? labels.enabledDescription : labels.disabledDescription}
        </p>
      </div>
      <Switch
        id="mcp-enabled"
        checked={enabled}
        disabled={pending}
        onCheckedChange={handleChange}
        aria-label={labels.toggleLabel}
      />
    </div>
  );
}
