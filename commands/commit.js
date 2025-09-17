import { exec } from "child_process";
import { callGeminiAPI } from "../services/gemini";
import { red, yellow, cyan, green } from "chalk";

async function generateCommit() {
  exec("git diff --staged", async (error, stdout) => {
    if (error) {
      console.error(red(`exec error: ${error}`));
      return;
    }

    if (!stdout) {
      console.log(
        yellow(
          "No changes to commit. Stage some files with 'git add .' first."
        )
      );
      return;
    }

    const prompt = `
      As an expert programmer, generate a concise, conventional commit message for the following code changes.
      The message should be a single line under 50 characters.
      
      Diff:
      ---
      ${stdout}
      ---
    `;

    const commitMessage = await callGeminiAPI(
      prompt,
      "Generating commit message..."
    );
    if (commitMessage) {
      console.log(cyan("\nSuggested Commit Message:\n"));
      console.log(green(`git commit -m "${commitMessage}"`));
    }
  });
}

export default { generateCommit };
