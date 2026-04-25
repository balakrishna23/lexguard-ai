import mammoth from "mammoth";

export async function extractTextFromBuffer(buffer: Buffer, mimeType: string): Promise<string> {
  if (mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } else if (mimeType === "text/plain") {
    return buffer.toString("utf-8");
  } else if (mimeType === "application/pdf") {
    // PDF extraction is usually handled on the client for better performance/rendering sync
    // but if needed on server, we'd use a library like pdf-parse.
    // For this project, the prompt says "pdfjs-dist (client), mammoth.js (for .docx on server)".
    return "PDF_CONTENT_PLACEHOLDER"; 
  }
  return buffer.toString("utf-8");
}
