export function base64ToFile(base64: string, filename: string = 'image.png'): File {
  // Extract content type and base64 data
  const match = base64.match(/^data:(.*?);base64,(.*)$/);
  if (!match) {
    throw new Error('Invalid Base64 string');
  }

  const contentType = match[1]; // e.g., "image/png"
  const byteCharacters = atob(match[2]); // Decode Base64 to binary
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i += 1) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: contentType });

  // Convert Blob to File
  return new File([blob], filename, { type: contentType });
}
