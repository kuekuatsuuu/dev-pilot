// services/gemini.js
require('dotenv').config();
import { GoogleGenerativeAI } from '@google/generative-ai';
import ora from 'ora';
import { green, red } from 'chalk';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

async function callGeminiAPI(prompt, loadingMessage = 'Thinking...') {
  const spinner = ora(loadingMessage).start();
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    spinner.succeed(green('Done!'));
    return response.text().trim();
  } catch (error) {
    spinner.fail(red('An error occurred.'));
    console.error(red('Error details:'), error);
    return null;
  }
}

export default { callGeminiAPI };