# dev-pilot: Your AI-Powered Command-Line Assistant

**Version:** 1.0.0

**Author:** Akash Abraham


## About

`dev-pilot` is an AI-powered command-line tool designed to boost developer productivity.  It leverages AI to automate common development tasks, saving you time and effort.  Currently, `dev-pilot` offers the following functionalities:

* **Intelligent Commit Message Generation:**  Analyzes staged git changes and generates concise, informative commit messages.
* **Natural Language to Shell Command Translation:** Translates natural language descriptions into executable shell commands.
* **README.md Generation:** Analyzes your project structure and generates a basic README.md file.


## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

**Prerequisites:**

* Node.js and npm (or yarn) installed on your system.

**Installation:**

1. Clone the repository:
   ```bash
   git clone <repository_url>
   ```
2. Navigate to the project directory:
   ```bash
   cd dev-pilot
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. (Optional) Create a `.env` file in the project root directory.  This file is currently not used but may be utilized in future versions for API keys or other environment-specific configurations.


## Usage

`dev-pilot` utilizes a simple command-line interface.  After installation, you can use the following commands:

* **Generate a commit message:**
   ```bash
   dev-pilot commit
   ```
   This command analyzes your staged Git changes and suggests a commit message.

* **Generate a shell command from a description:**
   ```bash
   dev-pilot shell "List all files in the current directory"
   ```
   This command takes a natural language description as input and attempts to generate the corresponding shell command.  The accuracy of the generated command depends on the clarity and specificity of the description.

* **Generate a README.md file:**
   ```bash
   dev-pilot readme
   ```
   This command analyzes the project structure and generates a basic `README.md` file.  The generated README will be a basic template and might need manual adjustments depending on your project's complexity.

**Example:**

To generate a shell command to list all `.js` files recursively:

```bash
dev-pilot shell "find all javascript files recursively"
```


##  Contributing

Contributions are welcome! Please feel free to open issues or submit pull requests.


## License

[Specify your license here, e.g., MIT License]


## Future Enhancements

Future versions of `dev-pilot` will include:

* Support for more programming languages and frameworks.
* Improved accuracy and context awareness for natural language processing.
* Enhanced README generation capabilities, including automatic inclusion of project metadata and documentation.
* Integration with popular code hosting platforms (e.g., GitHub).


## Testing

Currently, no formal tests are implemented.  To run the placeholder test (which will always fail):

```bash
npm test
```

This placeholder should be replaced with comprehensive unit and integration tests in future versions.
