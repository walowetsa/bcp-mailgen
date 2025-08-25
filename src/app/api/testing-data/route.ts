// import testingData from "@/lib/testingData";

// export async function GET() {
//     return Response.json(testingData);
// }

import { NextResponse } from 'next/server';
import * as xlsx from 'xlsx';
import { join } from 'path';
import { promises as fs } from 'fs';

export async function GET() {
  try {
    const filePath = join(process.cwd(), 'public', 'test.xlsx');
    const fileBuffer = await fs.readFile(filePath);

    const workbook = xlsx.read(fileBuffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0]; // Get the first sheet
    const sheet = workbook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet); // Convert to JSON

    return NextResponse.json(jsonData);
  } catch (error) {
    return NextResponse.json({ error: 'Error reading Excel file' }, { status: 500 });
  }
}