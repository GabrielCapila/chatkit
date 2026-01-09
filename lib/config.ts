import { ColorScheme, StartScreenPrompt, ThemeOption } from "@openai/chatkit";

export const WORKFLOW_ID =
  process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID?.trim() ?? "";

// Endpoint usado pelo frontend para criar a sessão do ChatKit.
// Usa um base path público opcional para suportar deploys em subdiretórios
// (por exemplo, https://dominio.com/minhaapp/api/create-session).
// Em desenvolvimento/local, basta não definir a env e ele continua como "/api/create-session".
const PUBLIC_BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

export const CREATE_SESSION_ENDPOINT = `${PUBLIC_BASE_PATH}/api/create-session`;

export const STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "O que você pode fazer?",
    prompt: "O que você pode fazer?",
    icon: "circle-question",
  },
  {
    label: "Quais são os próximos jogos de futebol hoje?",
    prompt: "Quais são os próximos jogos de futebol hoje?",
    icon: "circle-question",
  },
  
];

export const PLACEHOLDER_INPUT = "Pergunte qualquer coisa...";

export const GREETING = "Como eu posso te ajudar?";

export const getThemeConfig = (theme: ColorScheme): ThemeOption => ({
  color: {
    grayscale: {
      hue: 220,
      tint: 6,
      shade: theme === "dark" ? -1 : -4,
    },
    accent: {
      primary: theme === "dark" ? "#f1f5f9" : "#0f172a",
      level: 1,
    },
  },
  radius: "round",
  // Add other theme options here
  // chatkit.studio/playground to explore config options
});
