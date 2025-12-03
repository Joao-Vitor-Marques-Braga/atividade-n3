import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import type { CartItem } from "../../../context/CartContext";

interface GenerateOrderPDFParams {
    items: CartItem[];
    total: number;
    name: string;
    tableNumber: string;
    meatDoneness: string;
}

export async function generateOrderPDF({
    items,
    total,
    name,
    tableNumber,
    meatDoneness,
}: GenerateOrderPDFParams) {
    const hasBurgers = items.some((item) => item.categoryId === "burgers");

    const donenessText = {
        mal_passada: "Mal passada",
        ao_ponto: "Ao ponto",
        bem_passada: "Bem passada",
        boi_morreu: "Boi morreu atoa",
    }[meatDoneness] || meatDoneness;

    // Create a new PDFDocument
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { width, height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Colors
    const yellowColor = rgb(1, 0.8, 0.2); // Yellow-ish
    const blackColor = rgb(0, 0, 0);
    const grayColor = rgb(0.5, 0.5, 0.5);

    // --- Header ---
    // Yellow top border
    page.drawRectangle({
        x: 0,
        y: height - 10,
        width: width,
        height: 10,
        color: yellowColor,
    });

    // Logo / Brand Name
    page.drawText("Dough Master", {
        x: 50,
        y: height - 60,
        size: 20,
        font: fontBold,
        color: blackColor,
    });
    page.drawText("your favorite slice", {
        x: 50,
        y: height - 75,
        size: 10,
        font: font,
        color: grayColor,
    });

    // "Invoice" Title
    page.drawText("Invoice", {
        x: 50,
        y: height - 130,
        size: 40,
        font: fontBold,
        color: blackColor,
    });

    // --- Invoice Details ---
    const invoiceDetailsY = height - 180;

    // Left Column: Invoice To
    page.drawText("INVOICE TO:", {
        x: 50,
        y: invoiceDetailsY,
        size: 10,
        font: fontBold,
        color: blackColor,
    });
    page.drawText(name, {
        x: 50,
        y: invoiceDetailsY - 15,
        size: 12,
        font: font,
        color: grayColor,
    });
    page.drawText(`Mesa: ${tableNumber}`, {
        x: 50,
        y: invoiceDetailsY - 30,
        size: 10,
        font: font,
        color: grayColor,
    });
    if (hasBurgers) {
        page.drawText(`Ponto: ${donenessText}`, {
            x: 50,
            y: invoiceDetailsY - 45,
            size: 10,
            font: font,
            color: grayColor,
        });
    }

    // Right Column: Invoice Info
    const rightColX = 350;
    page.drawText("INVOICE NO:", {
        x: rightColX,
        y: invoiceDetailsY,
        size: 10,
        font: fontBold,
    });
    page.drawText("12345", {
        x: rightColX + 80,
        y: invoiceDetailsY,
        size: 10,
        font: font,
        color: grayColor,
    });

    page.drawText("DATE:", {
        x: rightColX,
        y: invoiceDetailsY - 15,
        size: 10,
        font: fontBold,
    });
    const today = new Date().toLocaleDateString("pt-BR");
    page.drawText(today, {
        x: rightColX + 80,
        y: invoiceDetailsY - 15,
        size: 10,
        font: font,
        color: grayColor,
    });

    // --- Table ---
    const tableStartY = invoiceDetailsY - 80;
    const col1X = 50; // Qty
    const col2X = 100; // Description
    const col3X = 400; // Price
    const col4X = 500; // Total

    // Table Header Background
    page.drawRectangle({
        x: 50,
        y: tableStartY - 15,
        width: width - 100,
        height: 25,
        color: blackColor,
    });

    // Table Headers
    const headerY = tableStartY - 8;
    page.drawText("Qty", {
        x: col1X + 10,
        y: headerY,
        size: 10,
        font: fontBold,
        color: rgb(1, 1, 1),
    });
    page.drawText("Description", {
        x: col2X,
        y: headerY,
        size: 10,
        font: fontBold,
        color: rgb(1, 1, 1),
    });
    page.drawText("Price", {
        x: col3X,
        y: headerY,
        size: 10,
        font: fontBold,
        color: rgb(1, 1, 1),
    });
    page.drawText("Total", {
        x: col4X,
        y: headerY,
        size: 10,
        font: fontBold,
        color: rgb(1, 1, 1),
    });

    // Table Rows
    let currentY = tableStartY - 40;
    items.forEach((item) => {
        page.drawText(item.quantity.toString(), {
            x: col1X + 15,
            y: currentY,
            size: 10,
            font: font,
            color: blackColor,
        });
        page.drawText(item.name, {
            x: col2X,
            y: currentY,
            size: 10,
            font: font,
            color: blackColor,
        });

        const price = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(item.price);
        page.drawText(price, {
            x: col3X,
            y: currentY,
            size: 10,
            font: font,
            color: blackColor,
        });

        const itemTotal = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
        }).format(item.price * item.quantity);
        page.drawText(itemTotal, {
            x: col4X,
            y: currentY,
            size: 10,
            font: font,
            color: blackColor,
        });

        // Row separator line
        page.drawLine({
            start: { x: 50, y: currentY - 10 },
            end: { x: width - 50, y: currentY - 10 },
            thickness: 1,
            color: yellowColor,
        });

        currentY -= 30;
    });

    // --- Footer / Totals ---
    const totalSectionY = currentY - 20;
    const totalLabelX = 350;
    const totalValueX = 500;

    page.drawText("Total", {
        x: totalLabelX,
        y: totalSectionY,
        size: 12,
        font: fontBold,
    });
    const totalFormatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(total);
    page.drawText(totalFormatted, {
        x: totalValueX,
        y: totalSectionY,
        size: 12,
        font: fontBold,
    });

    // Yellow line above total
    page.drawLine({
        start: { x: totalLabelX, y: totalSectionY + 15 },
        end: { x: width - 50, y: totalSectionY + 15 },
        thickness: 1,
        color: yellowColor,
    });

    // Yellow line below total
    page.drawLine({
        start: { x: totalLabelX, y: totalSectionY - 10 },
        end: { x: width - 50, y: totalSectionY - 10 },
        thickness: 1,
        color: yellowColor,
    });

    // Estimated Time
    page.drawText("Tempo estimado: 30 min", {
        x: 50,
        y: totalSectionY,
        size: 12,
        font: fontBold,
        color: blackColor,
    });

    // Bottom Footer
    page.drawRectangle({
        x: 50,
        y: 50,
        width: width - 100,
        height: 30,
        color: blackColor,
    });
    page.drawText("THANK YOU FOR YOUR BUSINESS", {
        x: width / 2 - 100,
        y: 60,
        size: 12,
        font: fontBold,
        color: rgb(1, 1, 1),
    });

    // Save PDF
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.download = "invoice_pedido.pdf";
    link.click();
}
