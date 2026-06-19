import { Resume, ColorPreset } from './types';

export async function generatePdf(resume: Resume, color: ColorPreset) {
  const html2canvas = (await import('html2canvas-pro')).default;
  const { jsPDF } = await import('jspdf');

  // Find the preview element or create a hidden one
  const previewEl = document.getElementById('resume-print-target');
  if (!previewEl) {
    console.error('No print target found');
    return;
  }

  // Store original styles
  const originalTransform = previewEl.style.transform;
  const originalTransformOrigin = previewEl.style.transformOrigin;

  // Reset transform for accurate capture
  previewEl.style.transform = 'none';
  previewEl.style.transformOrigin = 'top left';

  const canvas = await html2canvas(previewEl, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  // Restore original styles
  previewEl.style.transform = originalTransform;
  previewEl.style.transformOrigin = originalTransformOrigin;

  const imgData = canvas.toDataURL('image/png');

  // A4 dimensions in mm
  const pdfWidth = 210;
  const pdfHeight = 297;

  const pdf = new jsPDF('p', 'mm', 'a4');
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${resume.personalInfo.name || 'resume'}.pdf`);
}
