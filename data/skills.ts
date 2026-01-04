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
    license: 'Proprietary',
    useCase: 'Use when creating Word documents, editing existing .docx files, implementing tracked changes (redlining), or accessing document metadata and comments.',
    howToUse: '1. Convert to markdown via pandoc for reading\n2. Use docx-js (TypeScript) for creating new documents\n3. Use Python Document library for editing\n4. Unpack/pack OOXML for advanced manipulation',
    skillMd: `# DOCX Creation, Editing, and Analysis

Comprehensive document creation, editing, and analysis with support for tracked changes, comments, formatting preservation, and text extraction.

## Core Workflows
- **Reading**: Convert to markdown via pandoc, or access raw XML
- **Creating**: Use docx-js with Document, Paragraph, TextRun components
- **Editing**: Python Document library for OOXML manipulation
- **Redlining**: Tracked changes with systematic batch editing

## Additional Files
- **docx-js.md**: JavaScript/TypeScript document creation guide
- **ooxml.md**: Office Open XML technical reference`,
    files: [
      {
        name: 'SKILL.md',
        content: `---
name: docx
description: "Comprehensive document creation, editing, and analysis with support for tracked changes, comments, formatting preservation, and text extraction. When Claude needs to work with professional documents (.docx files) for: (1) Creating new documents, (2) Modifying or editing content, (3) Working with tracked changes, (4) Adding comments, or any other document tasks"
license: Proprietary. LICENSE.txt has complete terms
---

# DOCX creation, editing, and analysis

## Overview

A user may ask you to create, edit, or analyze the contents of a .docx file. A .docx file is essentially a ZIP archive containing XML files and other resources that you can read or edit. You have different tools and workflows available for different tasks.

## Workflow Decision Tree

### Reading/Analyzing Content
Use "Text extraction" or "Raw XML access" sections below

### Creating New Document
Use "Creating a new Word document" workflow

### Editing Existing Document
- **Your own document + simple changes**
  Use "Basic OOXML editing" workflow

- **Someone else's document**
  Use **"Redlining workflow"** (recommended default)

- **Legal, academic, business, or government docs**
  Use **"Redlining workflow"** (required)

## Reading and analyzing content

### Text extraction
If you just need to read the text contents of a document, you should convert the document to markdown using pandoc. Pandoc provides excellent support for preserving document structure and can show tracked changes:

\`\`\`bash
# Convert document to markdown with tracked changes
pandoc --track-changes=all path-to-file.docx -o output.md
# Options: --track-changes=accept/reject/all
\`\`\`

### Raw XML access
You need raw XML access for: comments, complex formatting, document structure, embedded media, and metadata. For any of these features, you'll need to unpack a document and read its raw XML contents.

#### Unpacking a file
\`python ooxml/scripts/unpack.py <office_file> <output_directory>\`

#### Key file structures
* \`word/document.xml\` - Main document contents
* \`word/comments.xml\` - Comments referenced in document.xml
* \`word/media/\` - Embedded images and media files
* Tracked changes use \`<w:ins>\` (insertions) and \`<w:del>\` (deletions) tags

## Creating a new Word document

When creating a new Word document from scratch, use **docx-js**, which allows you to create Word documents using JavaScript/TypeScript.

### Workflow
1. **MANDATORY - READ ENTIRE FILE**: Read [\`docx-js.md\`](docx-js.md) (~500 lines) completely from start to finish.
2. Create a JavaScript/TypeScript file using Document, Paragraph, TextRun components
3. Export as .docx using Packer.toBuffer()

## Editing an existing Word document

When editing an existing Word document, use the **Document library** (a Python library for OOXML manipulation).

### Workflow
1. **MANDATORY - READ ENTIRE FILE**: Read [\`ooxml.md\`](ooxml.md) (~600 lines) completely from start to finish.
2. Unpack the document: \`python ooxml/scripts/unpack.py <office_file> <output_directory>\`
3. Create and run a Python script using the Document library
4. Pack the final document: \`python ooxml/scripts/pack.py <input_directory> <office_file>\`

## Redlining workflow for document review

This workflow allows you to plan comprehensive tracked changes using markdown before implementing them in OOXML.

**Batching Strategy**: Group related changes into batches of 3-10 changes. This makes debugging manageable while maintaining efficiency.

**Principle: Minimal, Precise Edits**
When implementing tracked changes, only mark text that actually changes. Repeating unchanged text makes edits harder to review and appears unprofessional.

### Tracked changes workflow

1. **Get markdown representation**: Convert document to markdown with tracked changes preserved:
   \`\`\`bash
   pandoc --track-changes=all path-to-file.docx -o current.md
   \`\`\`

2. **Identify and group changes**: Review the document and identify ALL changes needed, organizing them into logical batches.

3. **Read documentation and unpack**:
   - **MANDATORY - READ ENTIRE FILE**: Read [\`ooxml.md\`](ooxml.md) completely.
   - **Unpack the document**: \`python ooxml/scripts/unpack.py <file.docx> <dir>\`

4. **Implement changes in batches**: Group changes logically and implement them together in a single script.

5. **Pack the document**: After all batches are complete, convert back to .docx:
   \`\`\`bash
   python ooxml/scripts/pack.py unpacked reviewed-document.docx
   \`\`\`

6. **Final verification**: Do a comprehensive check of the complete document.

## Converting Documents to Images

\`\`\`bash
# Convert DOCX to PDF
soffice --headless --convert-to pdf document.docx

# Convert PDF pages to JPEG images
pdftoppm -jpeg -r 150 document.pdf page
\`\`\`

## Dependencies

- **pandoc**: \`sudo apt-get install pandoc\` (for text extraction)
- **docx**: \`npm install -g docx\` (for creating new documents)
- **LibreOffice**: \`sudo apt-get install libreoffice\` (for PDF conversion)
- **Poppler**: \`sudo apt-get install poppler-utils\` (for pdftoppm)
- **defusedxml**: \`pip install defusedxml\` (for secure XML parsing)`,
      },
      {
        name: 'docx-js.md',
        content: `# DOCX Library Tutorial

Generate .docx files with JavaScript/TypeScript.

**Important: Read this entire document before starting.** Critical formatting rules and common pitfalls are covered throughout.

## Setup
\`\`\`javascript
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
        Header, Footer, AlignmentType, PageOrientation, LevelFormat, ExternalHyperlink,
        InternalHyperlink, TableOfContents, HeadingLevel, BorderStyle, WidthType,
        TabStopType, TabStopPosition, UnderlineType, ShadingType, VerticalAlign,
        SymbolRun, PageNumber, FootnoteReferenceRun, Footnote, PageBreak } = require('docx');

// Create & Save
const doc = new Document({ sections: [{ children: [/* content */] }] });
Packer.toBuffer(doc).then(buffer => fs.writeFileSync("doc.docx", buffer)); // Node.js
Packer.toBlob(doc).then(blob => { /* download logic */ }); // Browser
\`\`\`

## Text & Formatting
\`\`\`javascript
// IMPORTANT: Never use \\n for line breaks - always use separate Paragraph elements
new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 200, after: 200 },
  indent: { left: 720, right: 720 },
  children: [
    new TextRun({ text: "Bold", bold: true }),
    new TextRun({ text: "Italic", italics: true }),
    new TextRun({ text: "Underlined", underline: { type: UnderlineType.DOUBLE, color: "FF0000" } }),
    new TextRun({ text: "Colored", color: "FF0000", size: 28, font: "Arial" }),
    new TextRun({ text: "Highlighted", highlight: "yellow" }),
    new TextRun({ text: "x2", superScript: true }),
    new TextRun({ text: "H2O", subScript: true }),
  ]
})
\`\`\`

## Styles & Professional Formatting

\`\`\`javascript
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } }, // 12pt default
    paragraphStyles: [
      { id: "Title", name: "Title", basedOn: "Normal",
        run: { size: 56, bold: true, color: "000000", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 120 }, alignment: AlignmentType.CENTER } },
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, color: "000000", font: "Arial" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: "000000", font: "Arial" },
        paragraph: { spacing: { before: 180, after: 180 }, outlineLevel: 1 } },
    ],
  },
  sections: [{
    properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
    children: [
      new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun("Document Title")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Heading 1")] }),
    ]
  }]
});
\`\`\`

## Lists
\`\`\`javascript
// CRITICAL: Use LevelFormat.BULLET constant, NOT the string "bullet"
const doc = new Document({
  numbering: {
    config: [
      { reference: "bullet-list",
        levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbered-list",
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ]
  },
  sections: [{
    children: [
      new Paragraph({ numbering: { reference: "bullet-list", level: 0 },
        children: [new TextRun("First bullet point")] }),
      new Paragraph({ numbering: { reference: "numbered-list", level: 0 },
        children: [new TextRun("First numbered item")] }),
    ]
  }]
});
\`\`\`

## Tables
\`\`\`javascript
const tableBorder = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const cellBorders = { top: tableBorder, bottom: tableBorder, left: tableBorder, right: tableBorder };

new Table({
  columnWidths: [4680, 4680], // Values in DXA (twentieths of a point)
  margins: { top: 100, bottom: 100, left: 180, right: 180 },
  rows: [
    new TableRow({
      tableHeader: true,
      children: [
        new TableCell({
          borders: cellBorders,
          width: { size: 4680, type: WidthType.DXA },
          shading: { fill: "D5E8F0", type: ShadingType.CLEAR },
          verticalAlign: VerticalAlign.CENTER,
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: "Header", bold: true, size: 22 })]
          })]
        }),
      ]
    }),
  ]
})
\`\`\`

## Links & Navigation
\`\`\`javascript
// TOC (requires headings)
new TableOfContents("Table of Contents", { hyperlink: true, headingStyleRange: "1-3" }),

// External link
new Paragraph({
  children: [new ExternalHyperlink({
    children: [new TextRun({ text: "Google", style: "Hyperlink" })],
    link: "https://www.google.com"
  })]
}),

// Internal link & bookmark
new Paragraph({
  children: [new InternalHyperlink({
    children: [new TextRun({ text: "Go to Section", style: "Hyperlink" })],
    anchor: "section1"
  })]
}),
\`\`\`

## Images & Media
\`\`\`javascript
// CRITICAL: Always specify 'type' parameter - it's REQUIRED for ImageRun
new Paragraph({
  alignment: AlignmentType.CENTER,
  children: [new ImageRun({
    type: "png", // REQUIRED: png, jpg, jpeg, gif, bmp, svg
    data: fs.readFileSync("image.png"),
    transformation: { width: 200, height: 150, rotation: 0 },
    altText: { title: "Logo", description: "Company logo", name: "Name" }
  })]
})
\`\`\`

## Page Breaks
\`\`\`javascript
// CRITICAL: PageBreak must ALWAYS be inside a Paragraph
new Paragraph({ children: [new PageBreak()] }),

// Page break before paragraph
new Paragraph({
  pageBreakBefore: true,
  children: [new TextRun("This starts on a new page")]
})
\`\`\`

## Headers/Footers & Page Setup
\`\`\`javascript
const doc = new Document({
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }, // 1440 = 1 inch
        size: { orientation: PageOrientation.LANDSCAPE },
      }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun("Header Text")]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun("Page "), new TextRun({ children: [PageNumber.CURRENT] }),
                   new TextRun(" of "), new TextRun({ children: [PageNumber.TOTAL_PAGES] })]
      })] })
    },
    children: [/* content */]
  }]
});
\`\`\`

## Critical Issues & Common Mistakes
- **CRITICAL: PageBreak must ALWAYS be inside a Paragraph**
- **ALWAYS use ShadingType.CLEAR for table cell shading** - Never use ShadingType.SOLID
- Measurements in DXA (1440 = 1 inch)
- Each table cell needs at least 1 Paragraph
- TOC requires HeadingLevel styles only
- **NEVER use unicode symbols for bullets** - always use proper numbering configuration
- **NEVER use \\n for line breaks** - always use separate Paragraph elements
- **CRITICAL for images**: ImageRun REQUIRES \`type\` parameter
- **Tables**: Set \`columnWidths\` array + individual cell widths`,
      },
      {
        name: 'ooxml.md',
        content: `# Office Open XML Technical Reference

**Important: Read this entire document before starting.** This document covers:
- Technical Guidelines - Schema compliance rules
- Document Content Patterns - XML patterns for headings, lists, tables
- Document Library (Python) - Recommended approach for OOXML manipulation
- Tracked Changes (Redlining) - XML patterns for implementing tracked changes

## Technical Guidelines

### Schema Compliance
- **Element ordering in \`<w:pPr>\`**: \`<w:pStyle>\`, \`<w:numPr>\`, \`<w:spacing>\`, \`<w:ind>\`, \`<w:jc>\`
- **Whitespace**: Add \`xml:space='preserve'\` to \`<w:t>\` elements with leading/trailing spaces
- **Unicode**: Escape characters: \`"\` becomes \`&#8220;\`, apostrophe \`'\` becomes \`&#8217;\`
- **Tracked changes**: Use \`<w:del>\` and \`<w:ins>\` tags with \`w:author="Claude"\`
- **RSIDs must be 8-digit hex**: Use values like \`00AB1234\`

## Document Content Patterns

### Basic Structure
\`\`\`xml
<w:p>
  <w:r><w:t>Text content</w:t></w:r>
</w:p>
\`\`\`

### Headings and Styles
\`\`\`xml
<w:p>
  <w:pPr>
    <w:pStyle w:val="Title"/>
    <w:jc w:val="center"/>
  </w:pPr>
  <w:r><w:t>Document Title</w:t></w:r>
</w:p>

<w:p>
  <w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
  <w:r><w:t>Section Heading</w:t></w:r>
</w:p>
\`\`\`

### Text Formatting
\`\`\`xml
<!-- Bold -->
<w:r><w:rPr><w:b/><w:bCs/></w:rPr><w:t>Bold</w:t></w:r>
<!-- Italic -->
<w:r><w:rPr><w:i/><w:iCs/></w:rPr><w:t>Italic</w:t></w:r>
<!-- Underline -->
<w:r><w:rPr><w:u w:val="single"/></w:rPr><w:t>Underlined</w:t></w:r>
\`\`\`

### Tables
\`\`\`xml
<w:tbl>
  <w:tblPr>
    <w:tblStyle w:val="TableGrid"/>
    <w:tblW w:w="0" w:type="auto"/>
  </w:tblPr>
  <w:tblGrid>
    <w:gridCol w:w="4675"/><w:gridCol w:w="4675"/>
  </w:tblGrid>
  <w:tr>
    <w:tc>
      <w:tcPr><w:tcW w:w="4675" w:type="dxa"/></w:tcPr>
      <w:p><w:r><w:t>Cell 1</w:t></w:r></w:p>
    </w:tc>
  </w:tr>
</w:tbl>
\`\`\`

## Document Library (Python)

Use the Document class from \`scripts/document.py\` for all tracked changes and comments.

### Initialization
\`\`\`python
from scripts.document import Document, DocxXMLEditor

# Basic initialization
doc = Document('unpacked')

# Customize author and initials
doc = Document('unpacked', author="John Doe", initials="JD")

# Enable track revisions mode
doc = Document('unpacked', track_revisions=True)
\`\`\`

### Creating Tracked Changes

**CRITICAL**: Only mark text that actually changes. Keep ALL unchanged text outside \`<w:del>\`/\`<w:ins>\` tags.

\`\`\`python
# Minimal edit - change one word
node = doc["word/document.xml"].get_node(tag="w:r", contains="The report is monthly")
rpr = tags[0].toxml() if (tags := node.getElementsByTagName("w:rPr")) else ""
replacement = f'<w:r w:rsidR="00AB12CD">{rpr}<w:t>The report is </w:t></w:r><w:del><w:r>{rpr}<w:delText>monthly</w:delText></w:r></w:del><w:ins><w:r>{rpr}<w:t>quarterly</w:t></w:r></w:ins>'
doc["word/document.xml"].replace_node(node, replacement)

# Delete entire run
node = doc["word/document.xml"].get_node(tag="w:r", contains="text to delete")
doc["word/document.xml"].suggest_deletion(node)

# Delete entire paragraph
para = doc["word/document.xml"].get_node(tag="w:p", contains="paragraph to delete")
doc["word/document.xml"].suggest_deletion(para)
\`\`\`

### Adding Comments

\`\`\`python
# Add comment on a paragraph
para = doc["word/document.xml"].get_node(tag="w:p", contains="paragraph text")
doc.add_comment(start=para, end=para, text="Comment on this paragraph")

# Reply to existing comment
doc.reply_to_comment(parent_comment_id=0, text="I agree with this change")
\`\`\`

### Getting Nodes

\`\`\`python
# By text content
node = doc["word/document.xml"].get_node(tag="w:p", contains="specific text")

# By line range
para = doc["word/document.xml"].get_node(tag="w:p", line_number=range(100, 150))

# By attributes
node = doc["word/document.xml"].get_node(tag="w:del", attrs={"w:id": "1"})

# Combine filters
node = doc["word/document.xml"].get_node(tag="w:r", line_number=range(40, 60), contains="text")
\`\`\`

### Saving

\`\`\`python
# Save with automatic validation
doc.save()

# Save to different location
doc.save('modified-unpacked')
\`\`\`

## Tracked Changes (Redlining)

### Tracked Change Patterns

**Text Insertion:**
\`\`\`xml
<w:ins w:id="1" w:author="Claude" w:date="2025-07-30T23:05:00Z">
  <w:r w:rsidR="00792858">
    <w:t>inserted text</w:t>
  </w:r>
</w:ins>
\`\`\`

**Text Deletion:**
\`\`\`xml
<w:del w:id="2" w:author="Claude" w:date="2025-07-30T23:05:00Z">
  <w:r w:rsidDel="00792858">
    <w:delText>deleted text</w:delText>
  </w:r>
</w:del>
\`\`\`

**Deleting Another Author's Insertion:**
\`\`\`xml
<!-- Nest deletion inside the original insertion -->
<w:ins w:author="Jane Smith" w:id="16">
  <w:del w:author="Claude" w:id="40">
    <w:r><w:delText>monthly</w:delText></w:r>
  </w:del>
</w:ins>
<w:ins w:author="Claude" w:id="41">
  <w:r><w:t>weekly</w:t></w:r>
</w:ins>
\`\`\`

**Restoring Another Author's Deletion:**
\`\`\`xml
<!-- Leave their deletion unchanged, add new insertion after it -->
<w:del w:author="Jane Smith" w:id="50">
  <w:r><w:delText>within 30 days</w:delText></w:r>
</w:del>
<w:ins w:author="Claude" w:id="51">
  <w:r><w:t>within 30 days</w:t></w:r>
</w:ins>
\`\`\`

### Validation Rules
- **NEVER modify text inside another author's \`<w:ins>\` or \`<w:del>\` tags**
- **ALWAYS use nested deletions** to remove another author's insertions
- **Every edit must be properly tracked** with \`<w:ins>\` or \`<w:del>\` tags
- Always place \`<w:del>\` and \`<w:ins>\` at paragraph level containing complete \`<w:r>\` elements`,
      },
    ],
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
    license: 'Proprietary',
    useCase: 'Use when creating slide decks, editing existing presentations, extracting content, or working with PowerPoint templates.',
    howToUse: '1. Extract text with markitdown\n2. Use html2pptx for new presentations\n3. Unpack PPTX to edit XML directly\n4. Use scripts for thumbnail grids and slide rearrangement',
    skillMd: `# PPTX Creation, Editing, and Analysis

Presentation creation, editing, and analysis with support for templates, themes, and OOXML manipulation.

## Core Workflows
- **Reading**: Extract text with markitdown or access raw XML
- **Creating**: Use html2pptx workflow with color palettes
- **Template-Based**: Duplicate, rearrange, and replace content
- **Editing**: Direct OOXML manipulation

## Additional Files
- **html2pptx.md**: HTML to PowerPoint conversion guide
- **ooxml.md**: Office Open XML technical reference`,
    files: [
      {
        name: 'SKILL.md',
        content: `---
name: pptx
description: "Presentation creation, editing, and analysis. When Claude needs to work with presentations (.pptx files) for: (1) Creating new presentations, (2) Modifying or editing content, (3) Working with layouts, (4) Adding comments or speaker notes, or any other presentation tasks"
license: Proprietary. LICENSE.txt has complete terms
---

# PPTX creation, editing, and analysis

## Overview

A user may ask you to create, edit, or analyze the contents of a .pptx file. A .pptx file is essentially a ZIP archive containing XML files and other resources that you can read or edit.

## Reading and analyzing content

### Text extraction
\`\`\`bash
# Convert document to markdown
python -m markitdown path-to-file.pptx
\`\`\`

### Raw XML access
\`python ooxml/scripts/unpack.py <office_file> <output_dir>\`

#### Key file structures
* \`ppt/presentation.xml\` - Main presentation metadata
* \`ppt/slides/slide{N}.xml\` - Individual slide contents
* \`ppt/notesSlides/notesSlide{N}.xml\` - Speaker notes
* \`ppt/slideLayouts/\` - Layout templates
* \`ppt/theme/\` - Theme and styling information
* \`ppt/media/\` - Images and media files

## Creating a new presentation (without template)

Use the **html2pptx** workflow to convert HTML slides to PowerPoint.

### Design Principles
1. **Consider the subject matter**: Choose colors that reflect the content
2. **Use web-safe fonts only**: Arial, Helvetica, Times New Roman, Georgia, Courier New, Verdana
3. **Create clear visual hierarchy**: Through size, weight, and color

### Color Palette Examples
1. **Classic Blue**: Deep navy (#1C2833), slate gray (#2E4053), silver (#AAB7B8)
2. **Teal & Coral**: Teal (#5EA8A7), coral (#FE4447), white (#FFFFFF)
3. **Bold Red**: Red (#C0392B), orange (#F39C12), yellow (#F1C40F)
4. **Warm Blush**: Mauve (#A49393), blush (#EED6D3), rose (#E8B4B8)
5. **Black & Gold**: Gold (#BF9A4A), black (#000000), cream (#F4F6F6)

### Workflow
1. **Read html2pptx.md** completely for detailed syntax
2. Create HTML files with proper dimensions (720pt × 405pt for 16:9)
3. Use \`html2pptx()\` function to convert to PowerPoint
4. **Visual validation**: Generate thumbnails and inspect

## Editing an existing presentation

### Workflow
1. **Read ooxml.md** completely for OOXML structure
2. Unpack: \`python ooxml/scripts/unpack.py <file> <output_dir>\`
3. Edit XML files
4. **CRITICAL**: Validate after each edit: \`python ooxml/scripts/validate.py <dir>\`
5. Pack: \`python ooxml/scripts/pack.py <input_dir> <output_file>\`

## Creating with a template

### Workflow
1. **Extract and analyze template**:
   \`\`\`bash
   python -m markitdown template.pptx > template-content.md
   python scripts/thumbnail.py template.pptx
   \`\`\`

2. **Create template inventory** with slide descriptions

3. **Rearrange slides**:
   \`\`\`bash
   python scripts/rearrange.py template.pptx working.pptx 0,34,34,50
   \`\`\`

4. **Extract text inventory**:
   \`\`\`bash
   python scripts/inventory.py working.pptx text-inventory.json
   \`\`\`

5. **Apply replacements**:
   \`\`\`bash
   python scripts/replace.py working.pptx replacement-text.json output.pptx
   \`\`\`

## Creating Thumbnail Grids

\`\`\`bash
python scripts/thumbnail.py template.pptx [output_prefix]
# Options: --cols 4 (range: 3-6)
\`\`\`

## Dependencies

- **markitdown**: \`pip install "markitdown[pptx]"\`
- **pptxgenjs**: \`npm install -g pptxgenjs\`
- **playwright**: \`npm install -g playwright\`
- **sharp**: \`npm install -g sharp\`
- **LibreOffice**: For PDF conversion
- **Poppler**: For pdftoppm`,
      },
      {
        name: 'html2pptx.md',
        content: `# HTML to PowerPoint Guide

Convert HTML slides to PowerPoint presentations with accurate positioning.

## Creating HTML Slides

### Layout Dimensions
- **16:9** (default): \`width: 720pt; height: 405pt\`
- **4:3**: \`width: 720pt; height: 540pt\`
- **16:10**: \`width: 720pt; height: 450pt\`

### Supported Elements
- \`<p>\`, \`<h1>\`-\`<h6>\` - Text with styling
- \`<ul>\`, \`<ol>\` - Lists (never use manual bullets)
- \`<b>\`, \`<i>\`, \`<u>\` - Inline formatting
- \`<span>\` - Inline formatting with CSS
- \`<div>\` with bg/border - Becomes shape
- \`<img>\` - Images
- \`class="placeholder"\` - Reserved space for charts

### Critical Text Rules
- **ALL text MUST be inside \`<p>\`, \`<h1>\`-\`<h6>\`, \`<ul>\`, or \`<ol>\` tags**
- Text in \`<div>\` without text tags will be silently ignored
- **NEVER use manual bullet symbols** - Use \`<ul>\` or \`<ol>\` instead
- **Only web-safe fonts**: Arial, Helvetica, Times New Roman, Georgia, Courier New, Verdana

### Shape Styling (DIV elements only)
- **Backgrounds**: CSS \`background\` on \`<div>\` elements
- **Borders**: CSS \`border\` converts to PowerPoint shape borders
- **Border radius**: CSS \`border-radius\` for rounded corners
- **Box shadows**: CSS \`box-shadow\` converts to PowerPoint shadows

### Icons & Gradients
**CRITICAL**: Never use CSS gradients - they don't convert to PowerPoint.
Always rasterize to PNG first using Sharp:

\`\`\`javascript
const sharp = require('sharp');

// Rasterize icon
const svgString = ReactDOMServer.renderToStaticMarkup(
  React.createElement(FaHome, { color: "#4472c4", size: "256" })
);
await sharp(Buffer.from(svgString)).png().toFile("icon.png");
\`\`\`

## Using the html2pptx Library

\`\`\`javascript
const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_16x9';

const { slide, placeholders } = await html2pptx('slide1.html', pptx);

// Add chart to placeholder
if (placeholders.length > 0) {
    slide.addChart(pptx.charts.BAR, chartData, placeholders[0]);
}

await pptx.writeFile('output.pptx');
\`\`\`

## Using PptxGenJS

### Critical Rules
- **NEVER use # prefix** with hex colors - causes file corruption
- ✅ Correct: \`color: "FF0000"\`
- ❌ Wrong: \`color: "#FF0000"\`

### Adding Charts

\`\`\`javascript
slide.addChart(pptx.charts.BAR, [{
    name: "Sales",
    labels: ["Q1", "Q2", "Q3", "Q4"],
    values: [4500, 5500, 6200, 7100]
}], {
    ...placeholders[0],
    showTitle: true,
    title: 'Quarterly Sales',
    showCatAxisTitle: true,
    catAxisTitle: 'Quarter',
    showValAxisTitle: true,
    valAxisTitle: 'Sales ($000s)',
    chartColors: ["4472C4"]
});
\`\`\`

### Adding Tables

\`\`\`javascript
slide.addTable([
    ["Header 1", "Header 2"],
    ["Row 1, Col 1", "Row 1, Col 2"],
], {
    x: 0.5, y: 1, w: 9, h: 3,
    border: { pt: 1, color: "999999" },
    fill: { color: "F1F1F1" }
});
\`\`\`

### Adding Images

\`\`\`javascript
const imgWidth = 1860, imgHeight = 1519;
const aspectRatio = imgWidth / imgHeight;
const h = 3;
const w = h * aspectRatio;

slide.addImage({ path: "image.png", x: 1, y: 1.5, w, h });
\`\`\``,
      },
      {
        name: 'ooxml.md',
        content: `# Office Open XML Technical Reference for PowerPoint

**Important: Read this entire document before starting.** Incorrect implementation can create invalid PPTX files.

## Technical Guidelines

### Schema Compliance
- **Element ordering in \`<p:txBody>\`**: \`<a:bodyPr>\`, \`<a:lstStyle>\`, \`<a:p>\`
- **Whitespace**: Add \`xml:space='preserve'\` to \`<a:t>\` elements
- **Unicode**: Escape characters: \`"\` becomes \`&#8220;\`
- **Dirty attribute**: Add \`dirty="0"\` to \`<a:rPr>\` elements

## Presentation Structure

### Basic Slide Structure
\`\`\`xml
<p:sld>
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr>...</p:nvGrpSpPr>
      <p:grpSpPr>...</p:grpSpPr>
      <!-- Shapes go here -->
    </p:spTree>
  </p:cSld>
</p:sld>
\`\`\`

### Text Formatting
\`\`\`xml
<!-- Bold -->
<a:r><a:rPr b="1"/><a:t>Bold Text</a:t></a:r>

<!-- Italic -->
<a:r><a:rPr i="1"/><a:t>Italic Text</a:t></a:r>

<!-- Font and Size -->
<a:r>
  <a:rPr sz="2400" typeface="Arial">
    <a:solidFill><a:srgbClr val="FF0000"/></a:solidFill>
  </a:rPr>
  <a:t>Colored Arial 24pt</a:t>
</a:r>
\`\`\`

### Lists
\`\`\`xml
<!-- Bullet list -->
<a:p>
  <a:pPr lvl="0"><a:buChar char="•"/></a:pPr>
  <a:r><a:t>First bullet point</a:t></a:r>
</a:p>

<!-- Numbered list -->
<a:p>
  <a:pPr lvl="0"><a:buAutoNum type="arabicPeriod"/></a:pPr>
  <a:r><a:t>First numbered item</a:t></a:r>
</a:p>
\`\`\`

### Shapes
\`\`\`xml
<p:sp>
  <p:nvSpPr>
    <p:cNvPr id="3" name="Rectangle"/>
    <p:cNvSpPr/><p:nvPr/>
  </p:nvSpPr>
  <p:spPr>
    <a:xfrm>
      <a:off x="1000000" y="1000000"/>
      <a:ext cx="3000000" cy="2000000"/>
    </a:xfrm>
    <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
    <a:solidFill><a:srgbClr val="FF0000"/></a:solidFill>
  </p:spPr>
</p:sp>
\`\`\`

## Slide Operations

### Adding a New Slide
1. Create the slide file (\`ppt/slides/slideN.xml\`)
2. Update \`[Content_Types].xml\`
3. Update \`ppt/_rels/presentation.xml.rels\`
4. Update \`ppt/presentation.xml\` slide list
5. Create slide relationships if needed

### Reordering Slides
Update \`<p:sldId>\` order in \`ppt/presentation.xml\`:
\`\`\`xml
<p:sldIdLst>
  <p:sldId id="256" r:id="rId2"/>
  <p:sldId id="258" r:id="rId4"/>  <!-- Moved -->
  <p:sldId id="257" r:id="rId3"/>
</p:sldIdLst>
\`\`\`

### Deleting a Slide
1. Remove from \`ppt/presentation.xml\`
2. Remove from \`ppt/_rels/presentation.xml.rels\`
3. Remove from \`[Content_Types].xml\`
4. Delete slide files
5. Clean up unused media

## File Updates

**\`ppt/slides/_rels/slide1.xml.rels\`:**
\`\`\`xml
<Relationship Id="rId1" Type="...slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
<Relationship Id="rId2" Type="...image" Target="../media/image1.png"/>
\`\`\`

**\`[Content_Types].xml\`:**
\`\`\`xml
<Default Extension="png" ContentType="image/png"/>
<Override PartName="/ppt/slides/slide1.xml" ContentType="...slide+xml"/>
\`\`\`

## Common Errors to Avoid
- **Encodings**: Escape unicode characters
- **Images**: Add to \`ppt/media/\` and update relationships
- **IDs**: Use valid hexadecimal values
- **Themes**: Check all themes for colors`,
      },
    ],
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
