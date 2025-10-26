// These will be available on the window object from the CDN scripts
declare const html2canvas: any;
declare const jspdf: any;

export const exportToPdf = async (fileName: string): Promise<void> => {
    const element = document.getElementById('pdf-container');
    if (!element) {
        console.error("PDF container element not found.");
        alert("Sorry, there was an error creating the PDF.");
        return;
    }

    try {
        const { jsPDF } = jspdf;
        // A4 page is 210mm wide by 297mm tall
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        const canvas = await html2canvas(element, {
            scale: 2, // Keep scale for quality, but compress the image later
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
            windowWidth: element.scrollWidth,
            windowHeight: element.scrollHeight,
        });

        // Use JPEG format with a quality setting for significant compression.
        // 0.8 provides a good balance between quality and file size.
        const imgData = canvas.toDataURL('image/jpeg', 0.8);
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = imgHeight / imgWidth;
        
        const imgHeightOnPdf = pdfWidth * ratio;
        
        let position = 0;
        // Add the first page
        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeightOnPdf, undefined, 'MEDIUM');
        let heightLeft = imgHeightOnPdf - pdfHeight;

        // Add subsequent pages if the content overflows
        while (heightLeft > 0) {
          position -= pdfHeight; // Move the image "up" for the next page
          pdf.addPage();
          pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeightOnPdf, undefined, 'MEDIUM');
          heightLeft -= pdfHeight;
        }

        pdf.save(`${fileName}.pdf`);

    } catch (error) {
        console.error("Failed to export PDF:", error);
        alert("Sorry, there was an error creating the PDF.");
    }
};