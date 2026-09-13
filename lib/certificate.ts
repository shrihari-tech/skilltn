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

        // Add student name overlay
        // Adjust these coordinates based on where the empty space is in your certificate
        const nameX = 148; // Center horizontally (297 / 2)
        const nameY = 120; // Adjust this Y position to match the empty space
        const fontSize = 28;
        
        pdf.setFontSize(fontSize);
        pdf.setTextColor(0, 0, 0); // Black color
        pdf.setFont('helvetica', 'bold');
        
        // Center the text
        const textWidth = pdf.getTextWidth(studentName);
        pdf.text(studentName, nameX - textWidth / 2, nameY, { align: 'center' });

        // Add date
        const date = new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });
        
        pdf.setFontSize(14);
        pdf.setFont('helvetica', 'normal');
        pdf.text(date, nameX, nameY + 20, { align: 'center' });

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
