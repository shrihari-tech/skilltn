import jsPDF from 'jspdf';

export async function generateCertificate(studentName: string): Promise<void> {
  // Load the certificate template image
  const img = new Image();
  img.crossOrigin = 'anonymous';
  
  return new Promise((resolve, reject) => {
    img.onload = () => {
      try {
        // Create PDF with A4 landscape dimensions (297mm x 210mm)
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a4',
        });

        // Add the certificate image to the PDF
        // Adjust these coordinates based on your certificate template
        const pageWidth = 297;
        const pageHeight = 210;
        
        pdf.addImage(img, 'PNG', 0, 0, pageWidth, pageHeight);

        // Add student name overlay, centered over the certificate's name line
        const nameX = pageWidth * 0.614;
        const nameY = 105;
        const maxNameWidth = pageWidth * 0.46;
        const maxFontSize = 32;

        pdf.setFontSize(maxFontSize);
        pdf.setTextColor(0, 0, 0); // Black color
        pdf.setFont('helvetica', 'bold');

        const textWidth = pdf.getTextWidth(studentName);
        const fontSize = Math.min(
          maxFontSize,
          (maxFontSize * maxNameWidth) / textWidth
        );
        pdf.setFontSize(fontSize);
        pdf.text(studentName, nameX, nameY, { align: 'center' });

        // Save the PDF
        pdf.save(`Certificate_${studentName.replace(/\s+/g, '_')}.pdf`);
        resolve();
      } catch (error) {
        reject(error);
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load certificate image'));
    };

    img.src = '/images/certificate.png';
  });
}
