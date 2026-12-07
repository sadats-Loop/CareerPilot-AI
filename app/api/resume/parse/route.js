import { NextResponse } from "next/server";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";

export const runtime = "nodejs";
const MAX_FILE_SIZE = 8 * 1024 * 1024;

export async function POST(request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json({ error: "Choose a PDF or DOCX resume file." }, { status: 400 });
    }
    if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "The file must be smaller than 8 MB." }, { status: 413 });
    }
    const name = String(file.name || "").toLowerCase();
    const type = String(file.type || "").toLowerCase();
    const buffer = Buffer.from(await file.arrayBuffer());
    let extracted = "";
    if (name.endsWith(".pdf") || type === "application/pdf") {
      if (buffer.subarray(0, 4).toString() !== "%PDF") {
        return NextResponse.json({ error: "This does not appear to be a valid PDF file." }, { status: 400 });
      }
      const parsed = await pdfParse(buffer);
      extracted = parsed.text || "";
    } else if (name.endsWith(".docx") || type.includes("wordprocessingml")) {
      const parsed = await mammoth.extractRawText({ buffer });
      extracted = parsed.value || "";
    } else {
      return NextResponse.json({ error: "Unsupported format. Upload a PDF or DOCX file." }, { status: 415 });
    }
    extracted = extracted.replace(/\u0000/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    if (extracted.length < 40) {
      return NextResponse.json({ error: "We couldn't extract enough text. Try a text-based PDF or DOCX rather than a scanned image." }, { status: 422 });
    }
    if (extracted.length > 18000) extracted = extracted.slice(0, 18000);
    return NextResponse.json({ text: extracted, fileName: file.name, characters: extracted.length });
  } catch (error) {
    console.error("[CareerPilot resume parser]", error);
    return NextResponse.json({ error: "Could not read this resume. Try another PDF or DOCX file." }, { status: 500 });
  }
}
