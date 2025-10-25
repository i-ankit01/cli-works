#!/usr/bin/env node

import inquirer from "inquirer";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  console.log("🚀 HTML Boilerplate Creator");

  const { shouldCreate } = await inquirer.prompt([
    {
      type: "confirm",
      name: "shouldCreate",
      message: "Do you want to create a boilerplate HTML file?",
      default: true,
    },
  ]);

  if (!shouldCreate) {
    console.log("❌ Operation cancelled.");
    return;
  }

  const { filename } = await inquirer.prompt([
    {
      type: "input",
      name: "filename",
      message: "Enter the file name (without extension):",
      default: "index",
      validate: (input) => input.trim() !== "" || "File name cannot be empty",
    },
  ]);

  const templatePath = path.join(__dirname, "./templates/index.html");
  const targetPath = path.join(process.cwd(), `${filename}.html`);

  try {
    const template = await fs.readFile(templatePath, "utf-8");
    await fs.writeFile(targetPath, template);
    console.log(`✅ ${filename}.html created successfully in ${process.cwd()}`);
  } catch (err) {
    console.error("❌ Error creating file:", err.message);
  }
}

run();
