export const generateLanguagePrompt = (codeSnippet: string) => {
  return `
You are a programming language identifier.

Below is a snippet of source code. Your task is to identify which programming language it is written in. Be precise and return only the name of the language (e.g., JavaScript, Python, TypeScript, Go, etc.).

Code:
\`\`\`
${codeSnippet}
\`\`\`
`;
};
