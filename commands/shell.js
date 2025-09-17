import { callGeminiAPI } from "../services/gemini";
import { cyan, green } from "chalk";

async function generateShellCommand(description) {
  const prompt = `
    You are an expert in terminal commands for Linux, macOS, and Windows PowerShell.
    Based on the following description, provide only the single, best-fit, executable shell command.
    Do not provide any explanation or comments.

    Description: "${description}"
  `;

  const shellCommand = await callGeminiAPI(
    prompt,
    `Generating shell command for: "${description}"`
  );
  if (shellCommand) {
    console.log(cyan("\nGenerated Command:\n"));
    console.log(green(shellCommand));
  }
}

export default { generateShellCommand };
