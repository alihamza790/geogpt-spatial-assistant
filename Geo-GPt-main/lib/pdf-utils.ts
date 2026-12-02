import jsPDF from 'jspdf';
import { Message } from '@/lib/geogpt-store';

export const generatePDF = async (messages: Message[], title: string = 'GeoGPT Analysis Report') => {
    const doc = new jsPDF();
    let yPos = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxLineWidth = pageWidth - (margin * 2);

    // Title
    doc.setFontSize(20);
    doc.setTextColor(0, 150, 136); // Teal color
    doc.text(title, margin, yPos);
    yPos += 10;

    // Date
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, margin, yPos);
    yPos += 20;

    // Content
    for (const msg of messages) {
        // Check for page break
        if (yPos > doc.internal.pageSize.getHeight() - 20) {
            doc.addPage();
            yPos = 20;
        }

        // Role Header
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        if (msg.role === 'user') {
            doc.setTextColor(50, 50, 50);
            doc.text('User:', margin, yPos);
        } else {
            doc.setTextColor(0, 150, 136); // Teal for AI
            doc.text('GeoGPT:', margin, yPos);
        }
        yPos += 7;

        // Message Content (Clean Markdown)
        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0);

        // Simple markdown stripping (remove **, #, etc for cleaner PDF text)
        const cleanText = msg.content
            .replace(/\*\*/g, '')
            .replace(/###/g, '')
            .replace(/##/g, '')
            .replace(/`/g, '');

        const splitText = doc.splitTextToSize(cleanText, maxLineWidth);
        doc.text(splitText, margin, yPos);
        yPos += (splitText.length * 5) + 5;

        // Charts/Images
        if (msg.charts) {
            for (const chart of msg.charts) {
                if (yPos > doc.internal.pageSize.getHeight() - 80) {
                    doc.addPage();
                    yPos = 20;
                }

                try {
                    // Chart Title
                    doc.setFontSize(10);
                    doc.setFont('helvetica', 'italic');
                    doc.text(`Chart: ${chart.title}`, margin, yPos);
                    yPos += 5;

                    // Image
                    // data is base64 string
                    const imgData = `data:image/png;base64,${chart.data}`;
                    const imgProps = doc.getImageProperties(imgData);
                    const imgHeight = (imgProps.height * maxLineWidth) / imgProps.width;

                    // Limit height if too big
                    const finalHeight = Math.min(imgHeight, 100);
                    const finalWidth = (imgProps.width * finalHeight) / imgProps.height;

                    doc.addImage(imgData, 'PNG', margin, yPos, finalWidth, finalHeight);
                    yPos += finalHeight + 10;
                } catch (e) {
                    console.error("Error adding image to PDF", e);
                }
            }
        }

        // Add spacing between messages
        yPos += 10;
    }

    doc.save('geogpt-analysis-report.pdf');
};
