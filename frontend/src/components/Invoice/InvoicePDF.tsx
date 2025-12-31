
import jsPDF from "jspdf";

export const createInvoicePDF = (text: string) => {
  const pdf = new jsPDF();
  pdf.text(text, 20, 20);
  pdf.save("invoice.pdf");
};
