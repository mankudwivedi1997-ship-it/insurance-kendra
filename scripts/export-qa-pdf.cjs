const fs = require("fs");
const source = fs.readFileSync("docs/qa-audit.md", "utf8");
const pages = [];
let lines = [];
function flush() { if (lines.length) pages.push(lines); lines = []; }
function add(text, size = 10, bold = false) {
  const clean = text.replace(/`/g, "").replace(/[^\x20-\x7e]/g, "-");
  const limit = size > 14 ? 55 : 92;
  const words = clean.split(/\s+/);
  let line = "";
  for (const word of words) {
    if (line && (line + " " + word).length > limit) {
      if (lines.length >= 43) flush();
      lines.push({ text: line, size, bold });
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  if (lines.length >= 43) flush();
  lines.push({ text: line, size, bold });
}
add("INSURANCE KENDRA", 18, true);
add("Quality assurance report", 14, true);
add("Functional review | July 2026");
add("");
for (const raw of source.split(/\r?\n/)) {
  if (!raw.trim() || raw.startsWith("# ")) continue;
  if (raw.startsWith("## ")) { add(""); add(raw.slice(3), 14, true); }
  else if (raw.startsWith("|")) {
    if (raw.includes("---") || raw.includes("Severity | Location")) continue;
    const cells = raw.split("|").map(s => s.trim()).filter(Boolean);
    add(cells[0] + " | " + cells[1], 11, true);
    add(cells[2]);
    add("Correction: " + cells[3]);
    add("");
  } else add(raw);
}
flush();
const objects = [null, "<< /Type /Catalog /Pages 2 0 R >>", "", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];
const ids = [];
const escape = s => s.replace(/([\\()])/g, "\\$1");
pages.forEach((page, index) => {
  const id = objects.length;
  ids.push(id);
  let stream = "0.06 0.22 0.43 rg 40 810 515 3 re f\n";
  let y = 785;
  for (const line of page) {
    stream += "BT /" + (line.bold ? "F2" : "F1") + " " + line.size + " Tf 0.12 0.18 0.27 rg 40 " + y + " Td (" + escape(line.text) + ") Tj ET\n";
    y -= 16;
  }
  stream += "BT /F1 9 Tf 40 35 Td (Insurance Kendra QA | Page " + (index + 1) + " of " + pages.length + ") Tj ET\n";
  objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents " + (id + 1) + " 0 R >>");
  objects.push("<< /Length " + Buffer.byteLength(stream) + " >>\nstream\n" + stream + "endstream");
});
objects[2] = "<< /Type /Pages /Count " + ids.length + " /Kids [" + ids.map(id => id + " 0 R").join(" ") + "] >>";
let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let i = 1; i < objects.length; i++) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += i + " 0 obj\n" + objects[i] + "\nendobj\n";
}
const start = Buffer.byteLength(pdf);
pdf += "xref\n0 " + objects.length + "\n0000000000 65535 f \n";
for (const offset of offsets.slice(1)) pdf += String(offset).padStart(10, "0") + " 00000 n \n";
pdf += "trailer\n<< /Size " + objects.length + " /Root 1 0 R >>\nstartxref\n" + start + "\n%%EOF\n";
fs.mkdirSync("output/pdf", { recursive: true });
fs.writeFileSync("output/pdf/insurance-kendra-qa-audit.pdf", pdf);
