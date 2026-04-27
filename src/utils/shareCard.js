// Shareable card export using html2canvas
import html2canvas from 'html2canvas';

export async function generateShareCard(elementId) {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error('Share card element not found:', elementId);
    return null;
  }

  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#0a0a0a',
      scale: 2,
      useCORS: true,
      logging: false,
      width: element.offsetWidth,
      height: element.offsetHeight,
    });

    return canvas.toDataURL('image/png');
  } catch (err) {
    console.error('Failed to generate share card:', err);
    return null;
  }
}

export function downloadCard(dataUrl, filename = 'the-last-90-days.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function shareCard(dataUrl, title = 'THE LAST 90 DAYS') {
  if (navigator.share && navigator.canShare) {
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], 'the-last-90-days.png', { type: 'image/png' });
      
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title,
          text: 'My startup simulation results #TheLastNinetyDays',
          files: [file],
        });
        return true;
      }
    } catch (e) {
      // Fallback to download
    }
  }
  
  downloadCard(dataUrl);
  return false;
}
