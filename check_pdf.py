import PyPDF2
r = PyPDF2.PdfReader("Adarsh_Singh_Resume.pdf")
print("pages:", len(r.pages))
full = r.pages[0].extract_text() + (r.pages[1].extract_text() if len(r.pages) > 1 else "")
print("page1 text length:", len(r.pages[0].extract_text()))
print("page2 text length:", len(r.pages[1].extract_text()) if len(r.pages) > 1 else "n/a")
# Typographic checks (en-dashes and colons are correct typography)
print("availability en-dash 1–8 pm IST present:", "1\u20138 pm IST" in full)
print("availability 9:30 present:", "9:30" in full)
print("availability 11:30 pm IST present:", "11:30 pm IST" in full)
print("GPT trained from scratch present:", "GPT trained from scratch" in full)
print("What maintainers said present:", "What maintainers said" in full)
print("How I work present:", "Tests that fail when the fix is reverted" in full)
print("AI red teaming present:", "AI red teaming" in full)
print("Single column: page2 length is 0 means content fits page1\n")
print("=== Availability line ===")
for line in full.split("\n"):
    if "pm IST" in line:
        print(repr(line))
