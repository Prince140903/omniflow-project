import PyPDF2

# Open and read the PDF file
pdf_path = r'd:\New folder\Omniflow\Omniflow Profile.pdf'
reader = PyPDF2.PdfReader(pdf_path)

# Extract text from all pages
full_text = ""
for page_num, page in enumerate(reader.pages, 1):
    text = page.extract_text()
    full_text += f"--- Page {page_num} ---\n{text}\n\n"

print(full_text)
