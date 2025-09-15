import jsPDF from 'jspdf';

export const exportUtils = {
  // Export text as TXT file
  exportTxt: (text, filename = 'text-manipulator') => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  // Export text as PDF file
  exportPdf: (text, filename = 'text-manipulator') => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const margin = 20;
    const maxWidth = pageWidth - (margin * 2);
    
    // Set font
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    
    // Split text into lines that fit within the page width
    const lines = pdf.splitTextToSize(text, maxWidth);
    
    let y = margin;
    const lineHeight = 7;
    
    // Add text line by line
    for (let i = 0; i < lines.length; i++) {
      // Check if we need a new page
      if (y + lineHeight > pageHeight - margin) {
        pdf.addPage();
        y = margin;
      }
      
      pdf.text(lines[i], margin, y);
      y += lineHeight;
    }
    
    // Save the PDF
    pdf.save(`${filename}.pdf`);
  },

  // Export text as HTML file
  exportHtml: (text, filename = 'text-manipulator') => {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${filename}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            margin: 40px;
            color: #333;
        }
        .content {
            white-space: pre-wrap;
            word-wrap: break-word;
        }
    </style>
</head>
<body>
    <div class="content">${text.replace(/\n/g, '<br>')}</div>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  // Export text as JSON file
  exportJson: (text, filename = 'text-manipulator') => {
    const data = {
      text: text,
      wordCount: text.trim().split(/\s+/).length,
      charCount: text.length,
      charCountNoSpaces: text.replace(/\s/g, '').length,
      exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },

  // Copy text to clipboard
  copyToClipboard: async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return true;
      } catch (fallbackErr) {
        document.body.removeChild(textArea);
        return false;
      }
    }
  }
};
