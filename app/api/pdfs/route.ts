import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

function readPdfsDir(baseDir: string) {
  const exists = fs.existsSync(baseDir);
  if (!exists) return [] as any[];

  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  const result: any[] = [];

  for (const entry of entries) {
    if (entry.isDirectory()) {
      const dirPath = path.join(baseDir, entry.name);
      const files = fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((f) => f.isFile() && f.name.toLowerCase().endsWith(".pdf"))
        .map((f) => ({
          name: f.name,
          url: `/pdfs/${encodeURIComponent(entry.name)}/${encodeURIComponent(f.name)}`,
        }));

      if (files.length > 0) {
        result.push({
          folder: entry.name,
          files,
        });
      }
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) {
      // PDFs directly under baseDir
      result.push({
        folder: "root",
        files: [
          {
            name: entry.name,
            url: `/pdfs/${encodeURIComponent(entry.name)}`,
          },
        ],
      });
    }
  }

  return result;
}

export async function GET() {
  try {
    const publicDir = path.join(process.cwd(), "public");
    const pdfDir = path.join(publicDir, "pdfs");
    const data = readPdfsDir(pdfDir);
    return NextResponse.json({ ok: true, data });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message || "Unknown error" }, { status: 500 });
  }
}
