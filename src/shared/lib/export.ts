import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

/**
 * Helper to fetch a font from a public URL and convert it to Base64
 */
async function fetchFontAsBase64(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch font from ${url}`);
  }
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64data = reader.result as string;
      const base64 = base64data.split(",")[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

/**
 * Export data to Excel (.xlsx)
 * @param data Array of row data arrays (excluding headers)
 * @param headers Array of header strings
 * @param sheetName Name of the Excel sheet
 * @param fileName Name of the generated file (without extension)
 */
export function exportToExcel(
  data: any[][],
  headers: string[],
  sheetName: string,
  fileName: string
) {
  const worksheet = XLSX.utils.aoa_to_sheet([headers, ...data]);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}

/**
 * Export data to PDF (.pdf) with Unicode font support
 * @param title Title of the PDF document
 * @param headers Array of header strings
 * @param body Array of row data arrays
 * @param fileName Name of the generated file (without extension)
 */
export async function exportToPdf(
  title: string,
  headers: string[],
  body: any[][],
  fileName: string
) {
  const doc = new jsPDF() as any;

  try {
    // Load Unicode Font (Roboto-Regular) to support Vietnamese accents in PDF
    const fontBase64 = await fetchFontAsBase64("/fonts/Roboto-Regular.ttf");
    doc.addFileToVFS("Roboto-Regular.ttf", fontBase64);
    doc.addFont("Roboto-Regular.ttf", "Roboto", "normal");
    doc.setFont("Roboto");
  } catch (error) {
    console.warn(
      "Failed to load Unicode font. Falling back to default font. Vietnamese characters may not render correctly.",
      error
    );
  }

  // Document Title
  doc.setFontSize(16);
  doc.text(title, 14, 15);
  
  // Date of export
  doc.setFontSize(9);
  doc.text(`Ngày xuất bản: ${new Date().toLocaleDateString("vi-VN")}`, 14, 22);

  // Render Table using jsPDF-autotable
  autoTable(doc, {
    head: [headers],
    body: body,
    startY: 26,
    styles: {
      font: doc.getFont()?.fontName === "Roboto" ? "Roboto" : "Helvetica",
      fontSize: 8,
      cellPadding: 2,
    },
    headStyles: {
      fillColor: [16, 185, 129], // Emerald-600 to match DaotaoHIS style
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252], // Slate-50
    },
    margin: { top: 25, right: 14, bottom: 15, left: 14 },
  });

  doc.save(`${fileName}.pdf`);
}
