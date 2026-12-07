import type { Dictionary } from "../index.js";

type DictionaryOverlay = { [K in keyof Dictionary]?: Partial<Dictionary[K]> };

const dictionary: DictionaryOverlay = {
  settings: { apiKeys: { title: "Claves API", description: "Crea y administra claves API con solo los permisos necesarios.", createTitle: "Crear una clave API", name: "Nombre de la clave", namePlaceholder: "p. ej., despliegue CI", scopes: "Permisos", read: "Lectura", write: "Escritura", applications: "Aplicaciones", databases: "Bases de datos", deployments: "Despliegues", envvars: "Variables de entorno", githubapps: "Aplicaciones de GitHub", serverconfig: "Configuración del servidor", version: "Versión de la instancia", create: "Crear clave", creating: "Creando...", empty: "No se han creado claves API.", created: "Creada", lastUsed: "Último uso", neverUsed: "Nunca", revoked: "Revocada", revoke: "Revocar", revoking: "Revocando...", revokeTitle: "¿Revocar esta clave API?", revokeDescription: "Las aplicaciones que usen esta clave perderán el acceso inmediatamente.", tokenTitle: "Copia tu clave API ahora", tokenDescription: "Este token solo se muestra una vez. Cópialo y guárdalo de forma segura; no podrás recuperarlo más tarde.", copy: "Copiar token" } },
  auth: { signinTitle: "Bienvenido de nuevo", signupTitle: "Bienvenido", signinDescription: "Inicia sesión en tu cuenta de Delivery.", signupDescription: "Crea tu cuenta de Delivery.", emailLabel: "Correo electrónico", emailPlaceholder: "Introduce tu correo electrónico", passwordLabel: "Contraseña", passwordPlaceholder: "Introduce tu contraseña", repeatPasswordLabel: "Repetir contraseña", repeatPasswordPlaceholder: "Repite tu contraseña", showPassword: "Mostrar contraseña", hidePassword: "Ocultar contraseña", showRepeatPassword: "Mostrar confirmación de contraseña", hideRepeatPassword: "Ocultar confirmación de contraseña", noAccount: "¿No tienes una cuenta?", registerHere: "Regístrate aquí.", alreadyAccount: "¿Ya tienes una cuenta?", signInHere: "Inicia sesión aquí.", loading: "Cargando...", signIn: "Iniciar sesión", signUp: "Registrarse", invalidCredentials: "Correo electrónico o contraseña no válidos. Inténtalo de nuevo.", signUpFailed: "No se ha podido crear tu cuenta." },
  deployments: { title: "Despliegues", description: "Todos tus despliegues en curso y finalizados.", inProgress: "En curso", completed: "Finalizados", noOngoingTitle: "No hay despliegues en curso", noPreviousTitle: "No hay despliegues anteriores", liveLogs: "Registros en directo", checkingStatus: "Comprobando el estado...", applicationSettings: "Configuración de la aplicación", viewBuildLogs: "Ver registros de compilación", logs: "Registros", step: "Paso", endedAt: "Finalizado el", failedTitle: "No se ha podido desplegar tu aplicación", failedDescription: "Cuando hayas resuelto el problema, puedes volver a desplegar.", redeployment: "Redesplegando...", retry: "Reintentar", finished: "Despliegue finalizado", goToApplications: "Ir a la lista de aplicaciones", retrySuccess: "Se ha iniciado un nuevo intento de despliegue", retryFailed: "No se ha podido reintentar el despliegue. Inténtalo más tarde." },
  navigation: { platform: "Plataforma", deployments: "Despliegues", applications: "Aplicaciones", domainName: "Nombre de dominio", new: "Nuevo", databases: "Bases de datos", hub: "Hub", settings: "Configuración", general: "General", account: "Cuenta", team: "Equipo", apiKeys: "Claves API", logOut: "Cerrar sesión", toggle: "Alternar navegación" },
};

dictionary.settings = {
  ...dictionary.settings,
  mcp: {
    title: "MCP",
    description: "Activa o desactiva las herramientas MCP de esta instancia de Delivery.",
    toggleLabel: "Activar MCP",
    enabledDescription: "Las herramientas MCP están disponibles para los clientes conectados.",
    disabledDescription: "Las llamadas a MCP están bloqueadas para esta instancia.",
    enabledToast: "MCP se ha activado.",
    disabledToast: "MCP se ha desactivado.",
    updateError: "No se ha podido actualizar la configuración de MCP.",
  },
};

dictionary.navigation = {
  ...dictionary.navigation,
  mcp: "MCP",
};

export default dictionary;
