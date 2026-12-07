import type { Dictionary } from "../index.js";

type DictionaryOverlay = { [K in keyof Dictionary]?: Partial<Dictionary[K]> };

const dictionary: DictionaryOverlay = {
  settings: { apiKeys: { title: "API-Schlüssel", description: "Erstelle und verwalte API-Schlüssel mit genau den benötigten Berechtigungen.", createTitle: "API-Schlüssel erstellen", name: "Schlüsselname", namePlaceholder: "z. B. CI-Bereitstellung", scopes: "Berechtigungen", read: "Lesen", write: "Schreiben", applications: "Anwendungen", databases: "Datenbanken", deployments: "Bereitstellungen", envvars: "Umgebungsvariablen", githubapps: "GitHub-Apps", serverconfig: "Serverkonfiguration", version: "Instanzversion", create: "Schlüssel erstellen", creating: "Wird erstellt...", empty: "Es wurden keine API-Schlüssel erstellt.", created: "Erstellt", lastUsed: "Zuletzt verwendet", neverUsed: "Nie", revoked: "Widerrufen", revoke: "Widerrufen", revoking: "Wird widerrufen...", revokeTitle: "Diesen API-Schlüssel widerrufen?", revokeDescription: "Anwendungen mit diesem Schlüssel verlieren sofort ihren Zugriff.", tokenTitle: "Kopiere deinen API-Schlüssel jetzt", tokenDescription: "Dieses Token wird nur einmal angezeigt. Kopiere und speichere es sicher; später kann es nicht wiederhergestellt werden.", copy: "Token kopieren" } },
  auth: { signinTitle: "Willkommen zurück", signupTitle: "Willkommen", signinDescription: "Melde dich bei deinem Delivery-Konto an.", signupDescription: "Erstelle dein Delivery-Konto.", emailLabel: "E-Mail", emailPlaceholder: "E-Mail eingeben", passwordLabel: "Passwort", passwordPlaceholder: "Passwort eingeben", repeatPasswordLabel: "Passwort wiederholen", repeatPasswordPlaceholder: "Passwort wiederholen", showPassword: "Passwort anzeigen", hidePassword: "Passwort ausblenden", showRepeatPassword: "Passwortbestätigung anzeigen", hideRepeatPassword: "Passwortbestätigung ausblenden", noAccount: "Noch kein Konto?", registerHere: "Hier registrieren.", alreadyAccount: "Du hast bereits ein Konto?", signInHere: "Hier anmelden.", loading: "Wird geladen...", signIn: "Anmelden", signUp: "Registrieren", invalidCredentials: "Ungültige E-Mail oder ungültiges Passwort. Bitte versuche es erneut.", signUpFailed: "Dein Konto konnte nicht erstellt werden." },
  deployments: { title: "Bereitstellungen", description: "Alle laufenden und abgeschlossenen Bereitstellungen.", inProgress: "Laufend", completed: "Abgeschlossen", noOngoingTitle: "Keine laufenden Bereitstellungen", noPreviousTitle: "Keine vorherigen Bereitstellungen", liveLogs: "Live-Protokolle", checkingStatus: "Status wird geprüft...", applicationSettings: "Anwendungseinstellungen", viewBuildLogs: "Build-Protokolle anzeigen", logs: "Protokolle", step: "Schritt", endedAt: "Beendet am", failedTitle: "Deine Anwendung konnte nicht bereitgestellt werden", failedDescription: "Sobald du das Problem gelöst hast, kannst du erneut bereitstellen.", redeployment: "Wird erneut bereitgestellt...", retry: "Erneut versuchen", finished: "Bereitstellung abgeschlossen", goToApplications: "Zur Anwendungsliste", retrySuccess: "Neuer Bereitstellungsversuch wurde gestartet", retryFailed: "Bereitstellung konnte nicht erneut versucht werden. Bitte versuche es später erneut." },
  navigation: { platform: "Plattform", deployments: "Bereitstellungen", applications: "Anwendungen", domainName: "Domainname", new: "Neu", databases: "Datenbanken", hub: "Hub", settings: "Einstellungen", general: "Allgemein", account: "Konto", team: "Team", apiKeys: "API-Schlüssel", logOut: "Abmelden", toggle: "Navigation umschalten" },
};

dictionary.settings = {
  ...dictionary.settings,
  mcp: {
    title: "MCP",
    description: "Aktiviere oder deaktiviere die MCP-Tools für diese Delivery-Instanz.",
    toggleLabel: "MCP aktivieren",
    enabledDescription: "MCP-Tools sind für verbundene Clients verfügbar.",
    disabledDescription: "MCP-Aufrufe sind für diese Instanz gesperrt.",
    enabledToast: "MCP wurde aktiviert.",
    disabledToast: "MCP wurde deaktiviert.",
    updateError: "MCP-Einstellungen konnten nicht aktualisiert werden.",
  },
};

dictionary.navigation = {
  ...dictionary.navigation,
  mcp: "MCP",
};

export default dictionary;
