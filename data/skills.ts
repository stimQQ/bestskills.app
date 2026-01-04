import { Skill } from '@/lib/types';

export const skills: Skill[] = [
  // ==================== Documents ====================
  {
    id: 'pdf',
    name: 'PDF',
    description: 'Comprehensive PDF manipulation: extract text, tables, merge, split, OCR, watermarks, and form filling.',
    category: 'documents',
    tags: ['official', 'pdf', 'extraction', 'ocr'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/pdf',
    featured: true,
    official: true,
    license: 'Proprietary',
    useCase: 'Use when you need to read PDFs, extract text/tables, merge documents, split pages, apply OCR to scanned docs, add watermarks, or fill PDF forms.',
    howToUse: '1. Add the skill to your project\n2. Use pypdf for merging/splitting, pdfplumber for text/table extraction\n3. Use pytesseract for OCR on scanned documents\n4. Use reportlab for creating new PDFs',
    skillMd: `# PDF Processing Guide

Comprehensive PDF manipulation toolkit for extracting text and tables, creating new PDFs, merging/splitting documents, and handling forms.

## Key Libraries
- **pypdf**: Merge, split, rotate, extract metadata
- **pdfplumber**: Text and table extraction with layout preservation
- **reportlab**: Create PDFs (Canvas for drawing, Platypus for documents)

## Additional Files
- **forms.md**: PDF form filling instructions
- **reference.md**: Advanced features and JavaScript libraries`,
    files: [
      {
        name: 'SKILL.md',
        content: `---
name: pdf
description: Comprehensive PDF manipulation toolkit for extracting text and tables, creating new PDFs, merging/splitting documents, and handling forms. When Claude needs to fill in a PDF form or programmatically process, generate, or analyze PDF documents at scale.
license: Proprietary. LICENSE.txt has complete terms
---

# PDF Processing Guide

## Overview

This guide covers essential PDF processing operations using Python libraries and command-line tools. For advanced features, JavaScript libraries, and detailed examples, see reference.md. If you need to fill out a PDF form, read forms.md and follow its instructions.

## Quick Start

\`\`\`python
from pypdf import PdfReader, PdfWriter

# Read a PDF
reader = PdfReader("document.pdf")
print(f"Pages: {len(reader.pages)}")

# Extract text
text = ""
for page in reader.pages:
    text += page.extract_text()
\`\`\`

## Python Libraries

### pypdf - Basic Operations

#### Merge PDFs
\`\`\`python
from pypdf import PdfWriter, PdfReader

writer = PdfWriter()
for pdf_file in ["doc1.pdf", "doc2.pdf", "doc3.pdf"]:
    reader = PdfReader(pdf_file)
    for page in reader.pages:
        writer.add_page(page)

with open("merged.pdf", "wb") as output:
    writer.write(output)
\`\`\`

#### Split PDF
\`\`\`python
reader = PdfReader("input.pdf")
for i, page in enumerate(reader.pages):
    writer = PdfWriter()
    writer.add_page(page)
    with open(f"page_{i+1}.pdf", "wb") as output:
        writer.write(output)
\`\`\`

#### Extract Metadata
\`\`\`python
reader = PdfReader("document.pdf")
meta = reader.metadata
print(f"Title: {meta.title}")
print(f"Author: {meta.author}")
print(f"Subject: {meta.subject}")
print(f"Creator: {meta.creator}")
\`\`\`

#### Rotate Pages
\`\`\`python
reader = PdfReader("input.pdf")
writer = PdfWriter()

page = reader.pages[0]
page.rotate(90)  # Rotate 90 degrees clockwise
writer.add_page(page)

with open("rotated.pdf", "wb") as output:
    writer.write(output)
\`\`\`

### pdfplumber - Text and Table Extraction

#### Extract Text with Layout
\`\`\`python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    for page in pdf.pages:
        text = page.extract_text()
        print(text)
\`\`\`

#### Extract Tables
\`\`\`python
with pdfplumber.open("document.pdf") as pdf:
    for i, page in enumerate(pdf.pages):
        tables = page.extract_tables()
        for j, table in enumerate(tables):
            print(f"Table {j+1} on page {i+1}:")
            for row in table:
                print(row)
\`\`\`

#### Advanced Table Extraction
\`\`\`python
import pandas as pd

with pdfplumber.open("document.pdf") as pdf:
    all_tables = []
    for page in pdf.pages:
        tables = page.extract_tables()
        for table in tables:
            if table:  # Check if table is not empty
                df = pd.DataFrame(table[1:], columns=table[0])
                all_tables.append(df)

# Combine all tables
if all_tables:
    combined_df = pd.concat(all_tables, ignore_index=True)
    combined_df.to_excel("extracted_tables.xlsx", index=False)
\`\`\`

### reportlab - Create PDFs

#### Basic PDF Creation
\`\`\`python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

c = canvas.Canvas("hello.pdf", pagesize=letter)
width, height = letter

# Add text
c.drawString(100, height - 100, "Hello World!")
c.drawString(100, height - 120, "This is a PDF created with reportlab")

# Add a line
c.line(100, height - 140, 400, height - 140)

# Save
c.save()
\`\`\`

#### Create PDF with Multiple Pages
\`\`\`python
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib.styles import getSampleStyleSheet

doc = SimpleDocTemplate("report.pdf", pagesize=letter)
styles = getSampleStyleSheet()
story = []

# Add content
title = Paragraph("Report Title", styles['Title'])
story.append(title)
story.append(Spacer(1, 12))

body = Paragraph("This is the body of the report. " * 20, styles['Normal'])
story.append(body)
story.append(PageBreak())

# Page 2
story.append(Paragraph("Page 2", styles['Heading1']))
story.append(Paragraph("Content for page 2", styles['Normal']))

# Build PDF
doc.build(story)
\`\`\`

## Command-Line Tools

### pdftotext (poppler-utils)
\`\`\`bash
# Extract text
pdftotext input.pdf output.txt

# Extract text preserving layout
pdftotext -layout input.pdf output.txt

# Extract specific pages
pdftotext -f 1 -l 5 input.pdf output.txt  # Pages 1-5
\`\`\`

### qpdf
\`\`\`bash
# Merge PDFs
qpdf --empty --pages file1.pdf file2.pdf -- merged.pdf

# Split pages
qpdf input.pdf --pages . 1-5 -- pages1-5.pdf
qpdf input.pdf --pages . 6-10 -- pages6-10.pdf

# Rotate pages
qpdf input.pdf output.pdf --rotate=+90:1  # Rotate page 1 by 90 degrees

# Remove password
qpdf --password=mypassword --decrypt encrypted.pdf decrypted.pdf
\`\`\`

### pdftk (if available)
\`\`\`bash
# Merge
pdftk file1.pdf file2.pdf cat output merged.pdf

# Split
pdftk input.pdf burst

# Rotate
pdftk input.pdf rotate 1east output rotated.pdf
\`\`\`

## Common Tasks

### Extract Text from Scanned PDFs
\`\`\`python
# Requires: pip install pytesseract pdf2image
import pytesseract
from pdf2image import convert_from_path

# Convert PDF to images
images = convert_from_path('scanned.pdf')

# OCR each page
text = ""
for i, image in enumerate(images):
    text += f"Page {i+1}:\\n"
    text += pytesseract.image_to_string(image)
    text += "\\n\\n"

print(text)
\`\`\`

### Add Watermark
\`\`\`python
from pypdf import PdfReader, PdfWriter

# Create watermark (or load existing)
watermark = PdfReader("watermark.pdf").pages[0]

# Apply to all pages
reader = PdfReader("document.pdf")
writer = PdfWriter()

for page in reader.pages:
    page.merge_page(watermark)
    writer.add_page(page)

with open("watermarked.pdf", "wb") as output:
    writer.write(output)
\`\`\`

### Extract Images
\`\`\`bash
# Using pdfimages (poppler-utils)
pdfimages -j input.pdf output_prefix

# This extracts all images as output_prefix-000.jpg, output_prefix-001.jpg, etc.
\`\`\`

### Password Protection
\`\`\`python
from pypdf import PdfReader, PdfWriter

reader = PdfReader("input.pdf")
writer = PdfWriter()

for page in reader.pages:
    writer.add_page(page)

# Add password
writer.encrypt("userpassword", "ownerpassword")

with open("encrypted.pdf", "wb") as output:
    writer.write(output)
\`\`\`

## Quick Reference

| Task | Best Tool | Command/Code |
|------|-----------|--------------|
| Merge PDFs | pypdf | \`writer.add_page(page)\` |
| Split PDFs | pypdf | One page per file |
| Extract text | pdfplumber | \`page.extract_text()\` |
| Extract tables | pdfplumber | \`page.extract_tables()\` |
| Create PDFs | reportlab | Canvas or Platypus |
| Command line merge | qpdf | \`qpdf --empty --pages ...\` |
| OCR scanned PDFs | pytesseract | Convert to image first |
| Fill PDF forms | pdf-lib or pypdf (see forms.md) | See forms.md |

## Next Steps

- For advanced pypdfium2 usage, see reference.md
- For JavaScript libraries (pdf-lib), see reference.md
- If you need to fill out a PDF form, follow the instructions in forms.md
- For troubleshooting guides, see reference.md`,
      },
      {
        name: 'forms.md',
        content: `**CRITICAL: You MUST complete these steps in order. Do not skip ahead to writing code.**

If you need to fill out a PDF form, first check to see if the PDF has fillable form fields. Run this script from this file's directory:
 \`python scripts/check_fillable_fields <file.pdf>\`, and depending on the result go to either the "Fillable fields" or "Non-fillable fields" and follow those instructions.

# Fillable fields
If the PDF has fillable form fields:
- Run this script from this file's directory: \`python scripts/extract_form_field_info.py <input.pdf> <field_info.json>\`. It will create a JSON file with a list of fields in this format:
\`\`\`
[
  {
    "field_id": (unique ID for the field),
    "page": (page number, 1-based),
    "rect": ([left, bottom, right, top] bounding box in PDF coordinates, y=0 is the bottom of the page),
    "type": ("text", "checkbox", "radio_group", or "choice"),
  },
  // Checkboxes have "checked_value" and "unchecked_value" properties:
  {
    "field_id": (unique ID for the field),
    "page": (page number, 1-based),
    "type": "checkbox",
    "checked_value": (Set the field to this value to check the checkbox),
    "unchecked_value": (Set the field to this value to uncheck the checkbox),
  },
  // Radio groups have a "radio_options" list with the possible choices.
  {
    "field_id": (unique ID for the field),
    "page": (page number, 1-based),
    "type": "radio_group",
    "radio_options": [
      {
        "value": (set the field to this value to select this radio option),
        "rect": (bounding box for the radio button for this option)
      },
      // Other radio options
    ]
  },
  // Multiple choice fields have a "choice_options" list with the possible choices:
  {
    "field_id": (unique ID for the field),
    "page": (page number, 1-based),
    "type": "choice",
    "choice_options": [
      {
        "value": (set the field to this value to select this option),
        "text": (display text of the option)
      },
      // Other choice options
    ],
  }
]
\`\`\`
- Convert the PDF to PNGs (one image for each page) with this script (run from this file's directory):
\`python scripts/convert_pdf_to_images.py <file.pdf> <output_directory>\`
Then analyze the images to determine the purpose of each form field (make sure to convert the bounding box PDF coordinates to image coordinates).
- Create a \`field_values.json\` file in this format with the values to be entered for each field:
\`\`\`
[
  {
    "field_id": "last_name", // Must match the field_id from \`extract_form_field_info.py\`
    "description": "The user's last name",
    "page": 1, // Must match the "page" value in field_info.json
    "value": "Simpson"
  },
  {
    "field_id": "Checkbox12",
    "description": "Checkbox to be checked if the user is 18 or over",
    "page": 1,
    "value": "/On" // If this is a checkbox, use its "checked_value" value to check it. If it's a radio button group, use one of the "value" values in "radio_options".
  },
  // more fields
]
\`\`\`
- Run the \`fill_fillable_fields.py\` script from this file's directory to create a filled-in PDF:
\`python scripts/fill_fillable_fields.py <input pdf> <field_values.json> <output pdf>\`
This script will verify that the field IDs and values you provide are valid; if it prints error messages, correct the appropriate fields and try again.

# Non-fillable fields
If the PDF doesn't have fillable form fields, you'll need to visually determine where the data should be added and create text annotations. Follow the below steps *exactly*. You MUST perform all of these steps to ensure that the the form is accurately completed. Details for each step are below.
- Convert the PDF to PNG images and determine field bounding boxes.
- Create a JSON file with field information and validation images showing the bounding boxes.
- Validate the the bounding boxes.
- Use the bounding boxes to fill in the form.

## Step 1: Visual Analysis (REQUIRED)
- Convert the PDF to PNG images. Run this script from this file's directory:
\`python scripts/convert_pdf_to_images.py <file.pdf> <output_directory>\`
The script will create a PNG image for each page in the PDF.
- Carefully examine each PNG image and identify all form fields and areas where the user should enter data. For each form field where the user should enter text, determine bounding boxes for both the form field label, and the area where the user should enter text. The label and entry bounding boxes MUST NOT INTERSECT; the text entry box should only include the area where data should be entered. Usually this area will be immediately to the side, above, or below its label. Entry bounding boxes must be tall and wide enough to contain their text.

These are some examples of form structures that you might see:

*Label inside box*
\`\`\`
+------------------------+
| Name:                  |
+------------------------+
\`\`\`
The input area should be to the right of the "Name" label and extend to the edge of the box.

*Label before line*
\`\`\`
Email: _______________________
\`\`\`
The input area should be above the line and include its entire width.

*Label under line*
\`\`\`
_________________________
Name
\`\`\`
The input area should be above the line and include the entire width of the line. This is common for signature and date fields.

*Label above line*
\`\`\`
Please enter any special requests:
________________________________________________
\`\`\`
The input area should extend from the bottom of the label to the line, and should include the entire width of the line.

*Checkboxes*
\`\`\`
Are you a US citizen? Yes []  No []
\`\`\`
For checkboxes:
- Look for small square boxes ([]) - these are the actual checkboxes to target. They may be to the left or right of their labels.
- Distinguish between label text ("Yes", "No") and the clickable checkbox squares.
- The entry bounding box should cover ONLY the small square, not the text label.

### Step 2: Create fields.json and validation images (REQUIRED)
- Create a file named \`fields.json\` with information for the form fields and bounding boxes in this format:
\`\`\`
{
  "pages": [
    {
      "page_number": 1,
      "image_width": (first page image width in pixels),
      "image_height": (first page image height in pixels),
    },
    {
      "page_number": 2,
      "image_width": (second page image width in pixels),
      "image_height": (second page image height in pixels),
    }
    // additional pages
  ],
  "form_fields": [
    // Example for a text field.
    {
      "page_number": 1,
      "description": "The user's last name should be entered here",
      // Bounding boxes are [left, top, right, bottom]. The bounding boxes for the label and text entry should not overlap.
      "field_label": "Last name",
      "label_bounding_box": [30, 125, 95, 142],
      "entry_bounding_box": [100, 125, 280, 142],
      "entry_text": {
        "text": "Johnson", // This text will be added as an annotation at the entry_bounding_box location
        "font_size": 14, // optional, defaults to 14
        "font_color": "000000", // optional, RRGGBB format, defaults to 000000 (black)
      }
    },
    // Example for a checkbox. TARGET THE SQUARE for the entry bounding box, NOT THE TEXT
    {
      "page_number": 2,
      "description": "Checkbox that should be checked if the user is over 18",
      "entry_bounding_box": [140, 525, 155, 540],  // Small box over checkbox square
      "field_label": "Yes",
      "label_bounding_box": [100, 525, 132, 540],  // Box containing "Yes" text
      // Use "X" to check a checkbox.
      "entry_text": {
        "text": "X",
      }
    }
    // additional form field entries
  ]
}
\`\`\`

Create validation images by running this script from this file's directory for each page:
\`python scripts/create_validation_image.py <page_number> <path_to_fields.json> <input_image_path> <output_image_path>

The validation images will have red rectangles where text should be entered, and blue rectangles covering label text.

### Step 3: Validate Bounding Boxes (REQUIRED)
#### Automated intersection check
- Verify that none of bounding boxes intersect and that the entry bounding boxes are tall enough by checking the fields.json file with the \`check_bounding_boxes.py\` script (run from this file's directory):
\`python scripts/check_bounding_boxes.py <JSON file>\`

If there are errors, reanalyze the relevant fields, adjust the bounding boxes, and iterate until there are no remaining errors. Remember: label (blue) bounding boxes should contain text labels, entry (red) boxes should not.

#### Manual image inspection
**CRITICAL: Do not proceed without visually inspecting validation images**
- Red rectangles must ONLY cover input areas
- Red rectangles MUST NOT contain any text
- Blue rectangles should contain label text
- For checkboxes:
  - Red rectangle MUST be centered on the checkbox square
  - Blue rectangle should cover the text label for the checkbox

- If any rectangles look wrong, fix fields.json, regenerate the validation images, and verify again. Repeat this process until the bounding boxes are fully accurate.


### Step 4: Add annotations to the PDF
Run this script from this file's directory to create a filled-out PDF using the information in fields.json:
\`python scripts/fill_pdf_form_with_annotations.py <input_pdf_path> <path_to_fields.json> <output_pdf_path>\``,
      },
      {
        name: 'reference.md',
        content: `# PDF Processing Advanced Reference

This document contains advanced PDF processing features, detailed examples, and additional libraries not covered in the main skill instructions.

## pypdfium2 Library (Apache/BSD License)

### Overview
pypdfium2 is a Python binding for PDFium (Chromium's PDF library). It's excellent for fast PDF rendering, image generation, and serves as a PyMuPDF replacement.

### Render PDF to Images
\`\`\`python
import pypdfium2 as pdfium
from PIL import Image

# Load PDF
pdf = pdfium.PdfDocument("document.pdf")

# Render page to image
page = pdf[0]  # First page
bitmap = page.render(
    scale=2.0,  # Higher resolution
    rotation=0  # No rotation
)

# Convert to PIL Image
img = bitmap.to_pil()
img.save("page_1.png", "PNG")

# Process multiple pages
for i, page in enumerate(pdf):
    bitmap = page.render(scale=1.5)
    img = bitmap.to_pil()
    img.save(f"page_{i+1}.jpg", "JPEG", quality=90)
\`\`\`

### Extract Text with pypdfium2
\`\`\`python
import pypdfium2 as pdfium

pdf = pdfium.PdfDocument("document.pdf")
for i, page in enumerate(pdf):
    text = page.get_text()
    print(f"Page {i+1} text length: {len(text)} chars")
\`\`\`

## JavaScript Libraries

### pdf-lib (MIT License)

pdf-lib is a powerful JavaScript library for creating and modifying PDF documents in any JavaScript environment.

#### Load and Manipulate Existing PDF
\`\`\`javascript
import { PDFDocument } from 'pdf-lib';
import fs from 'fs';

async function manipulatePDF() {
    // Load existing PDF
    const existingPdfBytes = fs.readFileSync('input.pdf');
    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    // Get page count
    const pageCount = pdfDoc.getPageCount();
    console.log(\`Document has \${pageCount} pages\`);

    // Add new page
    const newPage = pdfDoc.addPage([600, 400]);
    newPage.drawText('Added by pdf-lib', {
        x: 100,
        y: 300,
        size: 16
    });

    // Save modified PDF
    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('modified.pdf', pdfBytes);
}
\`\`\`

#### Create Complex PDFs from Scratch
\`\`\`javascript
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';

async function createPDF() {
    const pdfDoc = await PDFDocument.create();

    // Add fonts
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Add page
    const page = pdfDoc.addPage([595, 842]); // A4 size
    const { width, height } = page.getSize();

    // Add text with styling
    page.drawText('Invoice #12345', {
        x: 50,
        y: height - 50,
        size: 18,
        font: helveticaBold,
        color: rgb(0.2, 0.2, 0.8)
    });

    // Add rectangle (header background)
    page.drawRectangle({
        x: 40,
        y: height - 100,
        width: width - 80,
        height: 30,
        color: rgb(0.9, 0.9, 0.9)
    });

    // Add table-like content
    const items = [
        ['Item', 'Qty', 'Price', 'Total'],
        ['Widget', '2', '$50', '$100'],
        ['Gadget', '1', '$75', '$75']
    ];

    let yPos = height - 150;
    items.forEach(row => {
        let xPos = 50;
        row.forEach(cell => {
            page.drawText(cell, {
                x: xPos,
                y: yPos,
                size: 12,
                font: helveticaFont
            });
            xPos += 120;
        });
        yPos -= 25;
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('created.pdf', pdfBytes);
}
\`\`\`

#### Advanced Merge and Split Operations
\`\`\`javascript
import { PDFDocument } from 'pdf-lib';
import fs from 'fs';

async function mergePDFs() {
    // Create new document
    const mergedPdf = await PDFDocument.create();

    // Load source PDFs
    const pdf1Bytes = fs.readFileSync('doc1.pdf');
    const pdf2Bytes = fs.readFileSync('doc2.pdf');

    const pdf1 = await PDFDocument.load(pdf1Bytes);
    const pdf2 = await PDFDocument.load(pdf2Bytes);

    // Copy pages from first PDF
    const pdf1Pages = await mergedPdf.copyPages(pdf1, pdf1.getPageIndices());
    pdf1Pages.forEach(page => mergedPdf.addPage(page));

    // Copy specific pages from second PDF (pages 0, 2, 4)
    const pdf2Pages = await mergedPdf.copyPages(pdf2, [0, 2, 4]);
    pdf2Pages.forEach(page => mergedPdf.addPage(page));

    const mergedPdfBytes = await mergedPdf.save();
    fs.writeFileSync('merged.pdf', mergedPdfBytes);
}
\`\`\`

### pdfjs-dist (Apache License)

PDF.js is Mozilla's JavaScript library for rendering PDFs in the browser.

#### Basic PDF Loading and Rendering
\`\`\`javascript
import * as pdfjsLib from 'pdfjs-dist';

// Configure worker (important for performance)
pdfjsLib.GlobalWorkerOptions.workerSrc = './pdf.worker.js';

async function renderPDF() {
    // Load PDF
    const loadingTask = pdfjsLib.getDocument('document.pdf');
    const pdf = await loadingTask.promise;

    console.log(\`Loaded PDF with \${pdf.numPages} pages\`);

    // Get first page
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 1.5 });

    // Render to canvas
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.height = viewport.height;
    canvas.width = viewport.width;

    const renderContext = {
        canvasContext: context,
        viewport: viewport
    };

    await page.render(renderContext).promise;
    document.body.appendChild(canvas);
}
\`\`\`

#### Extract Text with Coordinates
\`\`\`javascript
import * as pdfjsLib from 'pdfjs-dist';

async function extractText() {
    const loadingTask = pdfjsLib.getDocument('document.pdf');
    const pdf = await loadingTask.promise;

    let fullText = '';

    // Extract text from all pages
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();

        const pageText = textContent.items
            .map(item => item.str)
            .join(' ');

        fullText += \`\\n--- Page \${i} ---\\n\${pageText}\`;

        // Get text with coordinates for advanced processing
        const textWithCoords = textContent.items.map(item => ({
            text: item.str,
            x: item.transform[4],
            y: item.transform[5],
            width: item.width,
            height: item.height
        }));
    }

    console.log(fullText);
    return fullText;
}
\`\`\`

## Advanced Command-Line Operations

### poppler-utils Advanced Features

#### Extract Text with Bounding Box Coordinates
\`\`\`bash
# Extract text with bounding box coordinates (essential for structured data)
pdftotext -bbox-layout document.pdf output.xml

# The XML output contains precise coordinates for each text element
\`\`\`

#### Advanced Image Conversion
\`\`\`bash
# Convert to PNG images with specific resolution
pdftoppm -png -r 300 document.pdf output_prefix

# Convert specific page range with high resolution
pdftoppm -png -r 600 -f 1 -l 3 document.pdf high_res_pages

# Convert to JPEG with quality setting
pdftoppm -jpeg -jpegopt quality=85 -r 200 document.pdf jpeg_output
\`\`\`

### qpdf Advanced Features

#### Complex Page Manipulation
\`\`\`bash
# Split PDF into groups of pages
qpdf --split-pages=3 input.pdf output_group_%02d.pdf

# Extract specific pages with complex ranges
qpdf input.pdf --pages input.pdf 1,3-5,8,10-end -- extracted.pdf

# Merge specific pages from multiple PDFs
qpdf --empty --pages doc1.pdf 1-3 doc2.pdf 5-7 doc3.pdf 2,4 -- combined.pdf
\`\`\`

#### PDF Optimization and Repair
\`\`\`bash
# Optimize PDF for web (linearize for streaming)
qpdf --linearize input.pdf optimized.pdf

# Remove unused objects and compress
qpdf --optimize-level=all input.pdf compressed.pdf

# Attempt to repair corrupted PDF structure
qpdf --check input.pdf
qpdf --fix-qdf damaged.pdf repaired.pdf
\`\`\`

## Advanced Python Techniques

### pdfplumber Advanced Features

#### Extract Text with Precise Coordinates
\`\`\`python
import pdfplumber

with pdfplumber.open("document.pdf") as pdf:
    page = pdf.pages[0]

    # Extract all text with coordinates
    chars = page.chars
    for char in chars[:10]:  # First 10 characters
        print(f"Char: '{char['text']}' at x:{char['x0']:.1f} y:{char['y0']:.1f}")

    # Extract text by bounding box (left, top, right, bottom)
    bbox_text = page.within_bbox((100, 100, 400, 200)).extract_text()
\`\`\`

### reportlab Advanced Features

#### Create Professional Reports with Tables
\`\`\`python
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors

# Sample data
data = [
    ['Product', 'Q1', 'Q2', 'Q3', 'Q4'],
    ['Widgets', '120', '135', '142', '158'],
    ['Gadgets', '85', '92', '98', '105']
]

# Create PDF with table
doc = SimpleDocTemplate("report.pdf")
elements = []

# Add title
styles = getSampleStyleSheet()
title = Paragraph("Quarterly Sales Report", styles['Title'])
elements.append(title)

# Add table with advanced styling
table = Table(data)
table.setStyle(TableStyle([
    ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
    ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
    ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
    ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
    ('FONTSIZE', (0, 0), (-1, 0), 14),
    ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
    ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
    ('GRID', (0, 0), (-1, -1), 1, colors.black)
]))
elements.append(table)

doc.build(elements)
\`\`\`

## Performance Optimization Tips

### 1. For Large PDFs
- Use streaming approaches instead of loading entire PDF in memory
- Use \`qpdf --split-pages\` for splitting large files
- Process pages individually with pypdfium2

### 2. For Text Extraction
- \`pdftotext -bbox-layout\` is fastest for plain text extraction
- Use pdfplumber for structured data and tables
- Avoid \`pypdf.extract_text()\` for very large documents

### 3. For Image Extraction
- \`pdfimages\` is much faster than rendering pages
- Use low resolution for previews, high resolution for final output

### 4. Memory Management
\`\`\`python
# Process PDFs in chunks
def process_large_pdf(pdf_path, chunk_size=10):
    reader = PdfReader(pdf_path)
    total_pages = len(reader.pages)

    for start_idx in range(0, total_pages, chunk_size):
        end_idx = min(start_idx + chunk_size, total_pages)
        writer = PdfWriter()

        for i in range(start_idx, end_idx):
            writer.add_page(reader.pages[i])

        # Process chunk
        with open(f"chunk_{start_idx//chunk_size}.pdf", "wb") as output:
            writer.write(output)
\`\`\`

## Troubleshooting Common Issues

### Encrypted PDFs
\`\`\`python
# Handle password-protected PDFs
from pypdf import PdfReader

try:
    reader = PdfReader("encrypted.pdf")
    if reader.is_encrypted:
        reader.decrypt("password")
except Exception as e:
    print(f"Failed to decrypt: {e}")
\`\`\`

### Corrupted PDFs
\`\`\`bash
# Use qpdf to repair
qpdf --check corrupted.pdf
qpdf --replace-input corrupted.pdf
\`\`\`

### Text Extraction Issues
\`\`\`python
# Fallback to OCR for scanned PDFs
import pytesseract
from pdf2image import convert_from_path

def extract_text_with_ocr(pdf_path):
    images = convert_from_path(pdf_path)
    text = ""
    for i, image in enumerate(images):
        text += pytesseract.image_to_string(image)
    return text
\`\`\`

## License Information

- **pypdf**: BSD License
- **pdfplumber**: MIT License
- **pypdfium2**: Apache/BSD License
- **reportlab**: BSD License
- **poppler-utils**: GPL-2 License
- **qpdf**: Apache License
- **pdf-lib**: MIT License
- **pdfjs-dist**: Apache License`,
      },
    ],
  },
  {
    id: 'docx',
    name: 'DOCX',
    description: 'Create, edit, and analyze Word documents with tracked changes, formatting, and OOXML manipulation.',
    category: 'documents',
    tags: ['official', 'word', 'docx', 'ooxml'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/docx',
    featured: true,
    official: true,
    useCase: 'Use when creating Word documents, editing existing .docx files, implementing tracked changes (redlining), or accessing document metadata and comments.',
    howToUse: '1. Convert to markdown via pandoc for reading\n2. Use docx-js (TypeScript) for creating new documents\n3. Use Python Document library for editing\n4. Unpack/pack OOXML for advanced manipulation',
    skillMd: `# DOCX Skill

Create, edit, and analyze Word documents through multiple workflows.

## Core Capabilities
- **Reading**: Convert to markdown via pandoc, or access raw XML
- **Creating**: Use docx-js with Document, Paragraph, TextRun components
- **Editing**: Python Document library for OOXML manipulation
- **Redlining**: Tracked changes with systematic batch editing

## Key Commands
\`\`\`bash
# Unpack for editing
python ooxml/scripts/unpack.py <file.docx> <directory>

# Repack after changes
python ooxml/scripts/pack.py <directory> <output.docx>
\`\`\`

## Important
Read reference docs (ooxml.md ~600 lines) before major operations.`,
  },
  {
    id: 'doc-coauthoring',
    name: 'Doc Co-Authoring',
    description: 'Structured collaborative document creation with context gathering, refinement, and reader testing.',
    category: 'documents',
    tags: ['official', 'collaboration', 'writing', 'workflow'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring',
    official: true,
    useCase: 'Use when writing docs, drafting proposals, creating specs, PRDs, design docs, or RFCs that need structured collaboration.',
    howToUse: '1. Stage 1: Context gathering - close knowledge gaps\n2. Stage 2: Refinement - brainstorm, curate, draft sections\n3. Stage 3: Reader testing - validate with fresh perspective',
    skillMd: `# Doc Co-Authoring Workflow

Structured collaborative document creation in three stages.

## Stage 1: Context Gathering
- Understand document type, audience, desired impact
- Close knowledge gaps through questions
- Handle templates and shared documents

## Stage 2: Refinement & Structure
- Clarifying questions → Brainstorm 5-20 options
- Curate selections → Draft → Iterate
- Use str_replace for edits, not full reprints

## Stage 3: Reader Testing
- Test with fresh readers (sub-agents or manual)
- Check for ambiguity and false assumptions
- Validate comprehension

## Trigger Words
"write a doc", "draft a proposal", "create a spec", PRD, RFC`,
  },

  // ==================== Presentations ====================
  {
    id: 'pptx',
    name: 'PPTX',
    description: 'Create and edit PowerPoint presentations with templates, themes, and Office Open XML manipulation.',
    category: 'presentations',
    tags: ['official', 'powerpoint', 'slides', 'ooxml'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/pptx',
    featured: true,
    official: true,
    useCase: 'Use when creating slide decks, editing existing presentations, extracting content, or working with PowerPoint templates.',
    howToUse: '1. Extract text with markitdown\n2. Use html2pptx for new presentations\n3. Unpack PPTX to edit XML directly\n4. Use scripts for thumbnail grids and slide rearrangement',
    skillMd: `# PPTX Skill

Create and edit PowerPoint presentations.

## Reading & Analysis
\`\`\`bash
python -m markitdown file.pptx  # Extract text
python ooxml/scripts/unpack.py  # Access XML
\`\`\`

## Creating New Presentations
- Use html2pptx workflow
- 17 example color palettes available
- Web-safe fonts: Arial, Helvetica, Georgia
- 16:9 aspect ratio (720pt × 405pt)

## Template-Based Creation
\`\`\`bash
python scripts/thumbnail.py presentation.pptx
python scripts/rearrange.py input.pptx output.pptx 0,34,50
python scripts/replace.py working.pptx replacements.json output.pptx
\`\`\`

## Important
- 0-based slide indexing
- Validate after each XML edit
- Two-column layouts preferred for charts/tables`,
  },
  {
    id: 'theme-factory',
    name: 'Theme Factory',
    description: '10 professional themes with cohesive color palettes and font pairings for presentations and documents.',
    category: 'presentations',
    tags: ['official', 'themes', 'styling', 'colors'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/theme-factory',
    official: true,
    useCase: 'Use when you need professional, cohesive theming for presentations, documents, or web pages.',
    howToUse: '1. View theme showcase document\n2. Select from 10 pre-built themes\n3. Confirm selection\n4. Theme is applied with colors and typography',
    skillMd: `# Theme Factory

Professional styling toolkit with 10 curated themes.

## Available Themes
1. Ocean Depths
2. Sunset Boulevard
3. Forest Canopy
4. Modern Minimalist
5. Golden Hour
6. Arctic Frost
7. Desert Rose
8. Tech Innovation
9. Botanical Garden
10. Midnight Galaxy

## Each Theme Includes
- Cohesive color palette with hex codes
- Complementary font pairings (headers + body)
- Consistent styling across artifacts

## Custom Themes
Request custom themes based on descriptions - generated following same specifications as pre-built options.`,
  },

  // ==================== Data ====================
  {
    id: 'xlsx',
    name: 'XLSX',
    description: 'Create Excel spreadsheets with formulas, charts, financial formatting, and zero-error validation.',
    category: 'data',
    tags: ['official', 'excel', 'spreadsheet', 'formulas'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/xlsx',
    featured: true,
    official: true,
    useCase: 'Use when creating Excel files, building financial models, analyzing data, or generating spreadsheets with formulas and charts.',
    howToUse: '1. Use pandas for data analysis and bulk operations\n2. Use openpyxl for formatting and formulas\n3. Run recalc.py before delivery to verify formulas\n4. Follow color coding standards for financial models',
    skillMd: `# XLSX Skill

Create Excel spreadsheets with professional standards.

## Key Requirements
- **Zero Formula Errors**: No #REF!, #DIV/0!, #VALUE!, #N/A, #NAME?
- **Use Formulas**: Never hardcode calculated values

## Color Coding (Financial Models)
- **Blue text**: Hardcoded inputs
- **Black text**: Formulas/calculations
- **Green text**: Cross-sheet links
- **Red text**: External file links
- **Yellow background**: Key assumptions

## Number Formatting
- Currency: $#,##0 with units in headers
- Zeros display as "-"
- Percentages: 0.0%
- Negatives: (parentheses)

## Tools
- **pandas**: Analysis, visualization, bulk ops
- **openpyxl**: Formatting, formulas
- **recalc.py**: Validate formulas before delivery`,
  },

  // ==================== More Data ====================
  {
    id: 'csv-analyzer',
    name: 'CSV Analyzer',
    description: 'Analyze CSV files: summarize columns, detect patterns, clean data, and generate insights.',
    category: 'data',
    tags: ['csv', 'analysis', 'pandas'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when analyzing CSV data, generating summary statistics, cleaning datasets, or identifying data quality issues.',
    howToUse: '1. Load CSV with pandas\n2. Generate column statistics\n3. Identify missing/duplicate values\n4. Create visualizations',
    skillMd: `# CSV Analysis

Comprehensive CSV data analysis.

## Quick Analysis
\`\`\`python
import pandas as pd
df = pd.read_csv('data.csv')
print(df.describe())
print(df.info())
\`\`\`

## Data Quality Checks
- Missing values per column
- Duplicate rows
- Data type mismatches
- Outlier detection

## Output
- Summary statistics
- Distribution plots
- Correlation matrix
- Data quality report`,
  },
  {
    id: 'hf-dataset-creator',
    name: 'HF Dataset Creator',
    description: 'Create structured training datasets for Hugging Face with proper formatting and validation.',
    category: 'data',
    tags: ['huggingface', 'datasets', 'ml', 'training'],
    author: 'Hugging Face',
    repo: 'https://github.com/huggingface/skills',
    official: false,
    useCase: 'Use when creating datasets for ML training, formatting data for Hugging Face Hub, or preparing fine-tuning data.',
    howToUse: '1. Define dataset schema\n2. Format data to required structure\n3. Validate with datasets library\n4. Push to Hugging Face Hub',
    skillMd: `# HF Dataset Creation

Create training datasets for Hugging Face.

## Dataset Formats
- JSON Lines (.jsonl)
- Parquet for large datasets
- CSV for simple structures

## Schema Definition
\`\`\`python
from datasets import Dataset, Features, Value

features = Features({
    'text': Value('string'),
    'label': Value('int32')
})
\`\`\`

## Validation
- Check for missing values
- Verify data types
- Validate against schema
- Test loading with datasets`,
  },
  {
    id: 'd3-visualization',
    name: 'D3.js Visualization',
    description: 'Create interactive data visualizations with D3.js: charts, graphs, maps, and custom diagrams.',
    category: 'data',
    tags: ['d3', 'visualization', 'charts', 'interactive'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when creating custom data visualizations, interactive charts, or complex diagrams that go beyond standard charting libraries.',
    howToUse: '1. Select data and visualization type\n2. Set up SVG canvas with margins\n3. Create scales and axes\n4. Binddata and render elements',
    skillMd: `# D3.js Visualization

Create custom interactive visualizations.

## Setup
\`\`\`javascript
const svg = d3.select('#chart')
  .append('svg')
  .attr('width', width + margin.left + margin.right)
  .attr('height', height + margin.top + margin.bottom);
\`\`\`

## Common Patterns
- Scales: scaleLinear, scaleTime, scaleBand
- Axes: axisBottom, axisLeft
- Shapes: line, area, arc

## Interactions
- Tooltips on hover
- Zoom and pan
- Brush selection
- Transitions`,
  },

  // ==================== Coding ====================
  {
    id: 'mcp-builder',
    name: 'MCP Builder',
    description: 'Build high-quality Model Context Protocol servers with a four-phase development process.',
    category: 'coding',
    tags: ['official', 'mcp', 'integration', 'api'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/mcp-builder',
    featured: true,
    official: true,
    useCase: 'Use when building MCP servers to extend LLM capabilities, creating tool integrations, or connecting AI to external services.',
    howToUse: '1. Research: Study MCP design principles and target API\n2. Implement: Build with TypeScript SDK (recommended)\n3. Review: Test with MCP Inspector\n4. Evaluate: Create 10 complex test questions',
    skillMd: `# MCP Server Development

Build Model Context Protocol servers for LLM integrations.

## Four-Phase Process

### Phase 1: Research & Planning
- Study MCP design principles
- Review modelcontextprotocol.io docs
- Choose stack (TypeScript recommended)
- Plan API endpoint implementation

### Phase 2: Implementation
- Set up project structure
- Build API client, error handling
- Implement tools with schemas
- Use async operations + pagination

### Phase 3: Review & Test
- Verify code quality
- Test with MCP Inspector
- Run quality checks

### Phase 4: Evaluation
- Create 10 complex test questions
- Independent, read-only, verifiable

## Key Principles
- Clear, action-oriented tool names
- Actionable error messages
- Include tool annotations (readOnlyHint, etc.)`,
  },
  {
    id: 'web-artifacts-builder',
    name: 'Web Artifacts Builder',
    description: 'Create sophisticated Claude.ai HTML artifacts with React 18, TypeScript, Tailwind, and shadcn/ui.',
    category: 'coding',
    tags: ['official', 'react', 'artifacts', 'frontend'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder',
    official: true,
    useCase: 'Use when creating interactive React artifacts for Claude.ai, building self-contained HTML demos, or prototyping UIs.',
    howToUse: '1. Run scripts/init-artifact.sh to initialize\n2. Develop with React + TypeScript + Tailwind\n3. Bundle with scripts/bundle-artifact.sh\n4. Share the single bundle.html file',
    skillMd: `# Web Artifacts Builder

Create sophisticated HTML artifacts for Claude.ai.

## Tech Stack
- React 18 + TypeScript + Vite
- Tailwind CSS 3.4.1 + shadcn/ui
- Parcel for bundling
- 40+ pre-installed shadcn/ui components

## Workflow
\`\`\`bash
# 1. Initialize project
scripts/init-artifact.sh

# 2. Develop your artifact
# Modify generated code

# 3. Bundle to single HTML
scripts/bundle-artifact.sh
\`\`\`

## Output
Single \`bundle.html\` with all JS, CSS, and dependencies inlined.

## Design Note
Avoid AI-generated aesthetics: excessive centered layouts, purple gradients, uniform rounded corners, Inter font.`,
  },
  {
    id: 'webapp-testing',
    name: 'Web App Testing',
    description: 'Test local web applications through Python Playwright scripts with server lifecycle management.',
    category: 'coding',
    tags: ['official', 'testing', 'playwright', 'automation'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/webapp-testing',
    official: true,
    useCase: 'Use when testing local web applications, automating browser interactions, or validating dynamic web apps.',
    howToUse: '1. For static HTML: Read file, find selectors, write Playwright script\n2. For dynamic apps: Use with_server.py to manage servers\n3. Wait for networkidle before inspection\n4. Run scripts with --help first',
    skillMd: `# Web Application Testing

Test local web apps with Python Playwright.

## Decision Tree
1. **Static HTML**: Read file → find selectors → write script
2. **Dynamic (no server)**: Use helper script to manage servers
3. **Dynamic (server running)**: Reconnaissance-then-action pattern

## Key Script
\`\`\`bash
scripts/with_server.py  # Manages server lifecycle
\`\`\`

## Best Practices
- Run scripts with \`--help\` first
- Wait for \`page.wait_for_load_state('networkidle')\`
- Use synchronous Playwright patterns
- Select by text, role, CSS, or IDs

## Multi-Server Support
Handles backend + frontend servers through single command.`,
  },
  {
    id: 'skill-creator',
    name: 'Skill Creator',
    description: 'Guide for creating effective skills that extend Claude with specialized knowledge and workflows.',
    category: 'coding',
    tags: ['official', 'meta', 'development'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/skill-creator',
    official: true,
    useCase: 'Use when creating new skills or updating existing skills to extend Claude\'s capabilities.',
    howToUse: '1. Define YAML frontmatter (name + description)\n2. Write markdown body with instructions\n3. Optionally bundle resources (scripts/, references/, assets/)\n4. Test and iterate',
    skillMd: `# Skill Creator

Guide for building effective skills.

## SKILL.md Structure
\`\`\`yaml
name: my-skill
description: What this skill does and when to use it.
license: Complete terms in LICENSE.txt
\`\`\`

## Markdown Body
- Implementation instructions
- Workflow guidance
- Examples and best practices

## Optional Resources
- \`scripts/\` - Helper scripts
- \`references/\` - Documentation
- \`assets/\` - Images, templates

## Best Practices
- Clear, specific descriptions
- Actionable instructions
- Include examples
- Test with real scenarios`,
  },

  // ==================== More Coding ====================
  {
    id: 'code-review',
    name: 'Code Review',
    description: 'Automated PR review with security checks, performance analysis, and best practice validation.',
    category: 'coding',
    tags: ['review', 'security', 'best-practices'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when reviewing pull requests, checking code quality, identifying security issues, or enforcing coding standards.',
    howToUse: '1. Analyze PR diff\n2. Check for security vulnerabilities\n3. Validate coding standards\n4. Provide actionable feedback',
    skillMd: `# Code Review Automation

Comprehensive PR review and analysis.

## Review Checklist
- Security vulnerabilities (OWASP Top 10)
- Performance bottlenecks
- Code style consistency
- Test coverage
- Documentation completeness

## Security Checks
- SQL injection patterns
- XSS vulnerabilities
- Hardcoded secrets
- Insecure dependencies

## Output
- Line-by-line comments
- Summary of issues by severity
- Suggested improvements`,
  },
  {
    id: 'python-dev',
    name: 'Python Development',
    description: 'Modern Python 3.12+ patterns: type hints, async/await, dataclasses, and package management.',
    category: 'coding',
    tags: ['python', 'typing', 'async'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing Python code, setting up projects with uv/poetry, or implementing modern Python patterns.',
    howToUse: '1. Use type hints everywhere\n2. Prefer dataclasses over dicts\n3. Use async for I/O operations\n4. Manage deps with uv or poetry',
    skillMd: `# Modern Python Development

Python 3.12+ best practices and patterns.

## Type Hints
\`\`\`python
def process(items: list[str]) -> dict[str, int]:
    return {item: len(item) for item in items}
\`\`\`

## Dataclasses
\`\`\`python
@dataclass
class User:
    name: str
    email: str
    active: bool = True
\`\`\`

## Package Management
- uv for fast dependency resolution
- pyproject.toml for configuration
- Virtual environments via uv venv`,
  },
  {
    id: 'typescript-dev',
    name: 'TypeScript Development',
    description: 'TypeScript best practices: strict mode, generics, utility types, and Node.js patterns.',
    category: 'coding',
    tags: ['typescript', 'nodejs', 'types'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing TypeScript, configuring tsconfig, or building Node.js applications with strong typing.',
    howToUse: '1. Enable strict mode\n2. Use utility types (Partial, Pick, Omit)\n3. Prefer interfaces for objects\n4. Use generics for reusability',
    skillMd: `# TypeScript Best Practices

Strict TypeScript for robust applications.

## Configuration
\`\`\`json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
\`\`\`

## Utility Types
- Partial<T> - All properties optional
- Required<T> - All properties required
- Pick<T, K> - Select properties
- Omit<T, K> - Exclude properties

## Patterns
- Discriminated unions for state
- Branded types for IDs
- const assertions for literals`,
  },
  {
    id: 'database-design',
    name: 'Database Design',
    description: 'Schema design, indexing strategies, query optimization for SQL and NoSQL databases.',
    category: 'coding',
    tags: ['database', 'sql', 'schema'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when designing database schemas, optimizing queries, or choosing between SQL and NoSQL solutions.',
    howToUse: '1. Normalize to 3NF for OLTP\n2. Denormalize for read-heavy workloads\n3. Index foreign keys and WHERE columns\n4. Use EXPLAIN to analyze queries',
    skillMd: `# Database Design

Schema design and optimization patterns.

## Normalization
- 1NF: Atomic values, no repeating groups
- 2NF: No partial dependencies
- 3NF: No transitive dependencies

## Indexing Strategy
- Primary keys (clustered)
- Foreign keys
- Frequently filtered columns
- Composite indexes for multi-column queries

## Query Optimization
- Use EXPLAIN ANALYZE
- Avoid SELECT *
- Limit result sets
- Use appropriate JOIN types`,
  },
  {
    id: 'llm-app-dev',
    name: 'LLM Application Dev',
    description: 'Build LLM-powered applications: prompt engineering, RAG, fine-tuning, and production deployment.',
    category: 'coding',
    tags: ['llm', 'ai', 'rag', 'prompts'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    featured: true,
    official: false,
    useCase: 'Use when building AI applications, implementing RAG pipelines, or deploying LLM-based features.',
    howToUse: '1. Design effective prompts\n2. Implement RAG for knowledge\n3. Add guardrails and validation\n4. Monitor and evaluate outputs',
    skillMd: `# LLM Application Development

Build production-grade AI applications.

## Architecture
- Prompt templates with variables
- RAG: Embed → Retrieve → Generate
- Tool calling for actions
- Streaming for UX

## Best Practices
- Validate inputs and outputs
- Implement rate limiting
- Cache common queries
- Log for debugging

## Evaluation
- Human evaluation samples
- Automated metrics (BLEU, ROUGE)
- A/B testing in production`,
  },
  {
    id: 'playwright-testing',
    name: 'Playwright Testing',
    description: 'End-to-end browser testing with Playwright: selectors, assertions, visual testing, and CI integration.',
    category: 'coding',
    tags: ['testing', 'e2e', 'playwright', 'automation'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when writing E2E tests, automating browser interactions, or setting up visual regression testing.',
    howToUse: '1. Use role-based selectors\n2. Wait for network idle\n3. Use page object pattern\n4. Run in CI with traces',
    skillMd: `# Playwright Testing

Modern end-to-end browser testing.

## Selectors (Priority Order)
1. getByRole() - Accessibility
2. getByText() - User-visible
3. getByTestId() - Stable IDs
4. CSS/XPath - Last resort

## Best Practices
\`\`\`typescript
await page.goto(url);
await page.waitForLoadState('networkidle');
await expect(page.getByRole('button')).toBeVisible();
\`\`\`

## CI Integration
- Parallel execution
- Trace on failure
- Screenshot comparison`,
  },
  {
    id: 'changelog-gen',
    name: 'Changelog Generator',
    description: 'Generate changelogs from git commits following Keep a Changelog and Semantic Versioning.',
    category: 'coding',
    tags: ['changelog', 'git', 'documentation'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when generating release notes, maintaining CHANGELOG.md, or automating version documentation.',
    howToUse: '1. Parse git log since last tag\n2. Categorize by commit type\n3. Generate markdown sections\n4. Follow Keep a Changelog format',
    skillMd: `# Changelog Generation

Automate release documentation.

## Format (Keep a Changelog)
### [1.2.0] - 2025-01-04
#### Added
- New feature X

#### Changed
- Updated behavior Y

#### Fixed
- Bug fix Z

## Categories
- Added: New features
- Changed: Changes in existing functionality
- Deprecated: Soon-to-be removed
- Removed: Removed features
- Fixed: Bug fixes
- Security: Vulnerability fixes`,
  },

  // ==================== Design ====================
  {
    id: 'frontend-design',
    name: 'Frontend Design',
    description: 'Create distinctive, production-grade frontend interfaces that avoid generic aesthetics.',
    category: 'design',
    tags: ['official', 'ui', 'frontend', 'css'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/frontend-design',
    featured: true,
    official: true,
    useCase: 'Use when building user interfaces that need distinctive design, not generic templates. For production-grade frontends with strong visual identity.',
    howToUse: '1. Establish purpose, tone, and constraints first\n2. Choose a clear conceptual direction\n3. Select characterful fonts and cohesive palettes\n4. Prioritize CSS animations and intentional composition',
    skillMd: `# Frontend Design Skill

Create distinctive, production-grade interfaces.

## Design Thinking Process
1. Understand context before coding
2. Establish purpose, tone, constraints
3. Choose clear conceptual direction
4. Execute with precision

## Aesthetic Execution
- **Typography**: Characterful fonts, not defaults
- **Color**: Cohesive palettes via CSS variables
- **Motion**: CSS animations, staggered reveals
- **Composition**: Asymmetry, overlap, grid-breaking

## What to Avoid
- Predictable layouts
- Overused fonts (Inter, Roboto, Arial)
- Clichéd color schemes
- Cookie-cutter patterns

## Principle
Match implementation complexity to aesthetic vision.`,
  },
  {
    id: 'algorithmic-art',
    name: 'Algorithmic Art',
    description: 'Create generative art with p5.js by developing an algorithmic philosophy, then expressing it in code.',
    category: 'design',
    tags: ['official', 'generative', 'p5js', 'creative'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/algorithmic-art',
    official: true,
    useCase: 'Use when creating generative/algorithmic art, interactive visualizations, or exploring computational aesthetics.',
    howToUse: '1. Create algorithmic philosophy (.md) - name the movement, articulate the worldview\n2. Implement in p5.js - self-contained HTML with seed controls\n3. Include parameter controls for exploration',
    skillMd: `# Algorithmic Art

Create generative art through computational philosophy.

## Two-Step Process

### 1. Algorithmic Philosophy (.md)
- Name the movement (1-2 words)
- Write 4-6 paragraphs on computational worldview
- Emphasize noise functions, particle behaviors
- Focus on emergent complexity

### 2. p5.js Implementation
- Self-contained HTML from templates/viewer.html
- Seeded randomness for reproducibility
- Parameter controls for real-time exploration
- Seed navigation (prev/next/random/jump)

## Key Principle
"The algorithm flows from the philosophy, not from a menu of options."

## Output
Interactive viewer with regenerate, reset, and download buttons.`,
  },
  {
    id: 'canvas-design',
    name: 'Canvas Design',
    description: 'Create museum-quality visual art in PNG and PDF formats using design philosophy as foundation.',
    category: 'design',
    tags: ['official', 'art', 'visual', 'canvas'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/canvas-design',
    official: true,
    useCase: 'Use when creating high-quality visual designs, posters, or artwork that prioritizes visual communication over text.',
    howToUse: '1. Develop visual philosophy manifesto (4-6 paragraphs)\n2. Express it visually on canvas\n3. Focus on form, space, color, composition\n4. Refine rather than add elements',
    skillMd: `# Canvas Design

Create museum-quality visual art.

## Two-Step Process
1. **Philosophy** (.md): 4-6 paragraphs on form, space, color
2. **Canvas** (.pdf/.png): Visual expression

## Standards
- Work should appear "as if it took countless hours"
- "Painstaking attention" from "top of field"
- Professional-grade typography and spacing

## Critical Requirements
- Information communicates visually, not through text
- Nothing overlaps; proper margins
- Refinement over addition
- Never cartoonish or amateur

## Output
Single downloadable .pdf or .png with philosophy .md`,
  },
  {
    id: 'brand-guidelines',
    name: 'Brand Guidelines',
    description: 'Apply Anthropic brand identity with official colors, typography, and visual formatting standards.',
    category: 'design',
    tags: ['official', 'branding', 'anthropic', 'styling'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/brand-guidelines',
    official: true,
    useCase: 'Use when creating Anthropic-branded artifacts, applying official brand colors and typography.',
    howToUse: '1. Skill auto-applies fonts based on text size\n2. Headings 24pt+ use Poppins\n3. Body text uses Lora\n4. Colors selected relative to backgrounds',
    skillMd: `# Anthropic Brand Styling

Apply official Anthropic brand identity.

## Color Palette
- **Core**: Dark (#141413), Light (#faf9f5)
- **Gray**: Mid (#b0aea5), Light (#e8e6dc)
- **Accents**: Orange (#d97757), Blue (#6a9bcc), Green (#788c5d)

## Typography
- **Headings**: Poppins (Arial fallback)
- **Body**: Lora (Georgia fallback)

## Auto-Application
- 24pt+ text → Poppins
- Body content → Lora
- Colors via RGBColor class
- Accent colors cycle for shapes

## Note
Works without font installation; pre-installing optimizes results.`,
  },

  // ==================== Automation ====================
  {
    id: 'aws-skills',
    name: 'AWS CDK',
    description: 'Build AWS infrastructure with CDK patterns, Lambda functions, API Gateway, and cloud best practices.',
    category: 'automation',
    tags: ['aws', 'cdk', 'infrastructure', 'cloud'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when deploying AWS infrastructure, creating Lambda functions, setting up API Gateway, or managing cloud resources with CDK.',
    howToUse: '1. Define infrastructure as code with CDK\n2. Use TypeScript or Python CDK constructs\n3. Deploy with cdk deploy\n4. Follow AWS Well-Architected patterns',
    skillMd: `# AWS CDK Development

Build cloud infrastructure with AWS CDK.

## Core Patterns
- Lambda function deployment
- API Gateway REST/HTTP APIs
- DynamoDB tables and indexes
- S3 buckets with lifecycle policies
- IAM roles and policies

## Best Practices
- Use L2/L3 constructs over L1
- Implement least-privilege IAM
- Enable CloudWatch logging
- Use environment-specific stacks`,
  },
  {
    id: 'git-workflow',
    name: 'Git Workflow',
    description: 'Automated git operations: branching strategies, commit conventions, PR workflows, and repository analysis.',
    category: 'automation',
    tags: ['git', 'version-control', 'workflow'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when managing git repositories, creating branches, writing commits, or analyzing repository history.',
    howToUse: '1. Follow conventional commit format\n2. Use feature branch workflow\n3. Create descriptive PR titles\n4. Squash commits before merge',
    skillMd: `# Git Workflow Automation

Streamlined git operations and best practices.

## Commit Convention
- feat: New feature
- fix: Bug fix
- docs: Documentation
- refactor: Code restructuring
- test: Adding tests

## Branch Strategy
- main: Production-ready
- develop: Integration branch
- feature/*: New features
- hotfix/*: Emergency fixes

## PR Best Practices
- Clear title and description
- Link related issues
- Request appropriate reviewers`,
  },
  {
    id: 'file-organizer',
    name: 'File Organizer',
    description: 'Organize files by type, date, or content. Find duplicates, rename in bulk, and clean up directories.',
    category: 'automation',
    tags: ['files', 'organization', 'cleanup'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when organizing messy directories, finding duplicate files, batch renaming, or archiving old files.',
    howToUse: '1. Scan directory structure\n2. Categorize files by type/date\n3. Identify duplicates via hash\n4. Execute reorganization plan',
    skillMd: `# File Organization

Intelligent file organization and cleanup.

## Capabilities
- Sort files by extension, date, size
- Find duplicate files via MD5/SHA hash
- Batch rename with patterns
- Archive old files automatically

## Organization Patterns
- By date: YYYY/MM/DD structure
- By type: Documents, Images, Code, etc.
- By project: Group related files

## Safety
- Preview changes before execution
- Create backup before major reorganization`,
  },
  {
    id: 'sheets-cli',
    name: 'Google Sheets CLI',
    description: 'Read, write, and manipulate Google Sheets programmatically via command line and scripts.',
    category: 'automation',
    tags: ['google-sheets', 'spreadsheet', 'api'],
    author: 'Community',
    repo: 'https://github.com/heilcheng/awesome-agent-skills',
    official: false,
    useCase: 'Use when automating Google Sheets operations, syncing data, or building spreadsheet-based workflows.',
    howToUse: '1. Authenticate with Google API\n2. Use sheets-cli commands\n3. Read/write ranges\n4. Apply formulas programmatically',
    skillMd: `# Google Sheets CLI

Programmatic Google Sheets manipulation.

## Commands
- sheets read <spreadsheet_id> <range>
- sheets write <spreadsheet_id> <range> <data>
- sheets append <spreadsheet_id> <data>
- sheets format <spreadsheet_id> <range> <format>

## Authentication
- Service account JSON key
- OAuth2 user credentials

## Use Cases
- Data pipeline integration
- Report generation
- Form response processing`,
  },
  {
    id: 'invoice-organizer',
    name: 'Invoice Organizer',
    description: 'Extract data from invoices, organize by vendor/date, and prepare tax documentation.',
    category: 'automation',
    tags: ['invoices', 'tax', 'ocr', 'organization'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when organizing invoices for accounting, preparing tax documentation, or extracting invoice data.',
    howToUse: '1. Scan invoice PDFs/images\n2. Extract vendor, amount, date via OCR\n3. Categorize by expense type\n4. Generate summary reports',
    skillMd: `# Invoice Organization

Automate invoice processing and tax prep.

## Extraction
- Vendor name and address
- Invoice number and date
- Line items and totals
- Tax amounts

## Organization
- By vendor
- By date/quarter
- By expense category
- By tax deductibility

## Output
- CSV export for accounting software
- Summary reports by category
- Tax preparation worksheets`,
  },

  // ==================== Communication ====================
  {
    id: 'internal-comms',
    name: 'Internal Comms',
    description: 'Create internal communications: 3P updates, newsletters, FAQs, status reports, and incident reports.',
    category: 'communication',
    tags: ['official', 'writing', 'business', 'templates'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/internal-comms',
    official: true,
    useCase: 'Use when writing 3P updates (Progress/Plans/Problems), company newsletters, FAQ responses, status reports, or incident reports.',
    howToUse: '1. Identify communication type\n2. Load matching guideline from examples/\n3. Follow template for formatting, tone, content',
    skillMd: `# Internal Communications

Create professional internal comms.

## Communication Types
- 3P updates (Progress, Plans, Problems)
- Company newsletters
- FAQ responses
- Status reports
- Leadership updates
- Project updates
- Incident reports

## Available Templates
- \`3p-updates.md\` - Team progress reports
- \`company-newsletter.md\` - Org-wide messaging
- \`faq-answers.md\` - Common questions
- \`general-comms.md\` - Other internal comms

## Usage
Identify category → Load guideline → Follow template.

If request doesn't fit templates, ask for clarification.`,
  },
  {
    id: 'slack-gif-creator',
    name: 'Slack GIF Creator',
    description: 'Create animated GIFs optimized for Slack with validation tools and animation concepts.',
    category: 'communication',
    tags: ['official', 'gif', 'slack', 'animation'],
    author: 'Anthropic',
    repo: 'https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator',
    official: true,
    useCase: 'Use when creating animated GIFs for Slack - emoji reactions or message GIFs with proper dimensions and optimization.',
    howToUse: '1. Choose dimensions: 128x128 (emoji) or 480x480 (message)\n2. Use GIFBuilder to assemble frames\n3. Validate with Slack requirements checker\n4. Apply easing functions for smooth motion',
    skillMd: `# Slack GIF Creator

Create optimized animated GIFs for Slack.

## Technical Requirements
- **Emoji GIFs**: 128x128px, under 3 seconds
- **Message GIFs**: 480x480px
- **Frame rate**: 10-30 FPS
- **Colors**: 48-128 palette

## Core Tools
1. **GIFBuilder** - Assemble and optimize frames
2. **Validators** - Check Slack requirements
3. **Easing Functions** - ease_out, bounce_out, elastic_out
4. **Frame Helpers** - Gradients, circles, text, stars

## Animation Patterns
- Shake/vibrate (oscillation)
- Pulse/heartbeat (scaling)
- Bounce physics
- Rotation, fade, slide, zoom
- Particle bursts

## Philosophy
Use PIL primitives creatively, not rigid templates.`,
  },

  // ==================== Research ====================
  {
    id: 'competitive-analysis',
    name: 'Competitive Analysis',
    description: 'Analyze competitors: product features, pricing, market positioning, and strategic insights.',
    category: 'research',
    tags: ['competitive', 'market', 'analysis'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when researching competitors, analyzing market positioning, or preparing competitive intelligence reports.',
    howToUse: '1. Identify key competitors\n2. Analyze product features\n3. Compare pricing models\n4. Synthesize strategic insights',
    skillMd: `# Competitive Analysis

Research and analyze market competitors.

## Research Areas
- Product features comparison
- Pricing and packaging
- Target audience
- Market positioning
- Strengths and weaknesses

## Data Sources
- Company websites
- Review sites (G2, Capterra)
- Social media
- Press releases
- Job postings (for strategy hints)

## Output
- Feature comparison matrix
- SWOT analysis
- Positioning map
- Strategic recommendations`,
  },
  {
    id: 'lead-research',
    name: 'Lead Research',
    description: 'Research and qualify leads: company info, decision makers, pain points, and engagement opportunities.',
    category: 'research',
    tags: ['leads', 'sales', 'research'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when researching potential customers, qualifying leads, or preparing for sales outreach.',
    howToUse: '1. Research company background\n2. Identify decision makers\n3. Find pain points and triggers\n4. Suggest engagement approach',
    skillMd: `# Lead Research

Research and qualify sales leads.

## Company Research
- Industry and size
- Recent news and funding
- Technology stack
- Growth indicators

## Contact Research
- Decision makers
- Organizational structure
- LinkedIn profiles
- Email patterns

## Qualification
- Budget indicators
- Authority level
- Need signals
- Timeline hints`,
  },
  {
    id: 'hf-model-eval',
    name: 'HF Model Evaluation',
    description: 'Evaluate ML models on Hugging Face: benchmarks, metrics, and comparison reports.',
    category: 'research',
    tags: ['huggingface', 'evaluation', 'ml', 'benchmarks'],
    author: 'Hugging Face',
    repo: 'https://github.com/huggingface/skills',
    official: false,
    useCase: 'Use when evaluating ML models, running benchmarks, or comparing model performance.',
    howToUse: '1. Select evaluation metrics\n2. Prepare test datasets\n3. Run evaluation pipeline\n4. Generate comparison reports',
    skillMd: `# HF Model Evaluation

Evaluate and benchmark ML models.

## Metrics
- Accuracy, Precision, Recall, F1
- BLEU, ROUGE for text
- Perplexity for language models
- Custom metrics

## Evaluation Pipeline
\`\`\`python
from evaluate import load
metric = load("accuracy")
results = metric.compute(
    predictions=preds,
    references=labels
)
\`\`\`

## Comparison
- Model A vs Model B
- Before/after fine-tuning
- Cross-dataset evaluation`,
  },
  {
    id: 'context-engineering',
    name: 'Context Engineering',
    description: 'Master context management for AI agents: compression, memory systems, and multi-agent patterns.',
    category: 'research',
    tags: ['context', 'agents', 'memory', 'architecture'],
    author: 'Murat Can Koylan',
    repo: 'https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering',
    featured: true,
    official: false,
    useCase: 'Use when building AI agents, designing memory systems, or optimizing context usage in LLM applications.',
    howToUse: '1. Understand context fundamentals\n2. Apply compression strategies\n3. Design memory architecture\n4. Implement multi-agent patterns',
    skillMd: `# Context Engineering

Master context management for AI agents.

## Core Concepts
- Context window limits
- Progressive disclosure
- Context degradation patterns

## Compression Strategies
- Summarization
- Selective retrieval
- Hierarchical memory

## Multi-Agent Patterns
- Orchestrator pattern
- Peer-to-peer
- Hierarchical delegation

## Memory Systems
- Short-term (conversation)
- Long-term (persistent)
- Graph-based (relationships)`,
  },
  {
    id: 'content-researcher',
    name: 'Content Researcher',
    description: 'Research topics thoroughly and write content with proper citations and source verification.',
    category: 'research',
    tags: ['content', 'writing', 'citations', 'research'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when writing research-backed content, blog posts with citations, or technical articles requiring source verification.',
    howToUse: '1. Define research scope\n2. Gather and verify sources\n3. Synthesize information\n4. Write with proper citations',
    skillMd: `# Content Research & Writing

Research-backed content creation.

## Research Process
1. Define topic and scope
2. Identify authoritative sources
3. Verify claims across sources
4. Note conflicting information

## Source Types
- Academic papers
- Official documentation
- Reputable news outlets
- Industry reports

## Citation Format
- Inline links for web content
- Footnotes for formal documents
- Bibliography for papers

## Quality Checks
- Fact verification
- Source credibility
- Recency of information`,
  },
  {
    id: 'meeting-analyzer',
    name: 'Meeting Analyzer',
    description: 'Analyze meeting transcripts: extract action items, decisions, key points, and follow-ups.',
    category: 'research',
    tags: ['meetings', 'transcripts', 'analysis', 'productivity'],
    author: 'Community',
    repo: 'https://github.com/skillcreatorai/Ai-Agent-Skills',
    official: false,
    useCase: 'Use when processing meeting recordings, extracting action items, or creating meeting summaries.',
    howToUse: '1. Load meeting transcript\n2. Identify speakers\n3. Extract key information\n4. Generate structured summary',
    skillMd: `# Meeting Analysis

Extract insights from meeting transcripts.

## Extraction
- Action items with owners
- Decisions made
- Questions raised
- Follow-up topics

## Summary Structure
1. Meeting overview
2. Key decisions
3. Action items (who, what, when)
4. Open questions
5. Next steps

## Output Formats
- Executive summary
- Detailed notes
- Action item list
- Follow-up email draft`,
  },
];
