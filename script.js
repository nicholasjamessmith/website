// List of PDF file paths in your project
const pdfFiles = [
  '../njswebsite/assets/writing/cracked_window2.pdf',
  '../njswebsite/assets/writing/nobody2.pdf',
  '../njswebsite/assets/writing/yellow_dream2.pdf'
];

const container = document.getElementById('pdf-container');

async function loadPDF(filePath) {
  try {
    const loadingTask = pdfjsLib.getDocument(filePath);
    const pdf = await loadingTask.promise;

    const page = await pdf.getPage(1); // Render only the first page

    // Create PDF card container
    const card = document.createElement('div');
    card.classList.add('pdf-card');

    // Create canvas for thumbnail
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');

    const viewport = page.getViewport({ scale: 0.5 });
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    await page.render({ canvasContext: context, viewport }).promise;

    // Extract text preview
    const textContent = await page.getTextContent();
    const textItems = textContent.items.map(item => item.str).join(' ').slice(0, 200) + '...';

    // Create text preview element
    const textPreview = document.createElement('div');
    textPreview.classList.add('text-preview');
    textPreview.textContent = textItems;

    // Append canvas and text preview
    card.appendChild(canvas);
    card.appendChild(textPreview);
    container.appendChild(card);

  } catch (error) {
    console.error('Error loading PDF:', filePath, error);
  }
}

// Load all PDF files
pdfFiles.forEach(file => loadPDF(file));
