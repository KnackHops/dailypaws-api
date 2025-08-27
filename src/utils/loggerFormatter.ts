const loggerFormatter = (message: string) => {
  const timestamp = new Date().toISOString();
  const content = `${timestamp} - ${message}`;
  const maxWidth = 80;

  if (content.length > maxWidth) {
    const border = "═".repeat(maxWidth);
    return `\n${border}\n${content}\n${border}\n`;
  }

  const width = Math.max(content.length + 4, 50);
  const border = "═".repeat(width - 2);
  const paddedContent = ` ${content.padEnd(width - 3)} `;

  return `\n╔${border}╗\n║${paddedContent}║\n╚${border}╝\n`;
};

export { loggerFormatter };
