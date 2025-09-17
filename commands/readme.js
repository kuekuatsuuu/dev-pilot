import { readFile, readdir, writeFile } from "fs/promises";
import path from "path";
import chalk from "chalk";
import { callGeminiAPI } from "../services/gemini.js";
const getProjectStructure = async (directory = ".") => {
  const directoryEntries = await readdir(directory, { withFileTypes: true });

  const paths = directoryEntries
    .filter(
      (entry) =>
        !entry.name.includes("node_modules") && !entry.name.includes(".git")
    )
    .map((entry) => {
      const fullPath = path.resolve(directory, entry.name);
      return entry.isDirectory() ? `${entry.name}/` : entry.name;
    });

  return paths.join("\n");
};

export const generateReadme = async () => {
  try {
    console.log(chalk.blue("Inspecting project to generate README..."));
    const packageJsonString = await readFile("package.json", "utf8");
    const { name, description, author, version, main, scripts } =
      JSON.parse(packageJsonString);
    const fileTree = await getProjectStructure();
    let entryPointCode = "Could not read main file.";
    if (main) {
      try {
        entryPointCode = await readFile(main, "utf8");
      } catch (err) {
        console.warn(
          chalk.yellow(
            `Warning: Could not read the main file specified in package.json: ${main}`
          )
        );
      }
    }
    const prompt = `
      You are an expert technical writer. Generate a complete README.md file for a project with the following details.
      **Project Metadata:**
      - Name: ${name || "N/A"}
      - Description: ${description || "N/A"}
      - Author: ${author || "N/A"}
      - Version: ${version || "N/A"}
      - Scripts: ${JSON.stringify(scripts, null, 2) || "N/A"}
      **Project File Structure:**
      ${fileTree}
      **Main Source Code (${main || "N/A"}):**
      \`\`\`javascript
      ${entryPointCode}
      \`\`\`
      **Instructions:**
      Based on this information, create a professional README.md. Infer key features and create sections for "About", "Getting Started", and "Usage".
    `;
    const readmeContent = await callGeminiAPI(
      prompt,
      "Generating README.md from project analysis..."
    );
    if (readmeContent) {
      const cleanedContent = readmeContent.replace(/^```markdown\n|```$/g, "");
      await writeFile("README.md", cleanedContent);
      console.log(chalk.green("\n✅ Successfully created README.md!"));
    }
  } catch (error) {
    console.error(
      chalk.red(
        "\n❌ Failed to generate README.md. Make sure a package.json file exists."
      )
    );
    console.error(chalk.red("Error Details:"), error);
  }
};
