import 'dotenv/config';
import { GoogleGenerativeAI } from "@google/generative-ai";
import ora from "ora";
import chalk from "chalk";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

async function callGeminiAPI(prompt, loadingMessage = "Thinking...") {
  const spinner = ora(loadingMessage).start();
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    spinner.succeed(chalk.green("Done!")); 
    return response.text().trim();
  } catch (error) {
    spinner.fail(chalk.red("An error occurred.")); 
    console.error(chalk.red("Error details:"), error); 
    return null;
  }
}

export { callGeminiAPI };
