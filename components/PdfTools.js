'use client';
import { useState } from 'react';
import { lib, mk, base, formatBytes, useRun, Drop, Out, NOTE, openPdf } from './shared';
import { parseRanges } from '../lib/pageRanges';

const PDF = 'application/pdf';
const CHOOSE = { msg: 'Please choose a PDF first.' };
const badRange = (total) => ({ msg: `Type page numbers between 1 and ${total}, for example 1-3, 5.`, isError: true });
const pdfBlob = async (doc) => new Blob([await doc.save()], { type: PDF });

async function load(file) {
  const P = await lib('pdflib');
  try { return { P, doc: await P.PDFDocument.load(await file.arrayBuffer()) }; }
  catch { throw new Error('This PDF is password protected or damaged, so it cannot be changed.'); }
}

export function SplitPdf() {
  const [files, setFiles] = useState([]), [mode, setMode] = useState('pick'), [ranges, setRanges] = useState('');
  const [st, run] = useRun(async (say) => {
    if (!files[0]) return CHOOSE;
    const { P, doc } = await load(files[0]), total = doc.getPageCount(), name = base(files[0]);
    const extract = async (pages) => {
      const out = await P.PDFDocument.create();
      (await out.copyPages(doc, pages.map((n) => n - 1))).forEach((p) => out.addPage(p));
      return out.save();
    };
    if (mode === 'pick') {
      const groups = parseRanges(ranges, total);
      if (!groups) return badRange(total);
      const pages = groups.flat();
      return { msg: `New PDF with ${pages.length} of ${total} pages.`, file: mk(new Blob([await extract(pages)], { type: PDF }), `${name}_pages.pdf`) };
    }
    const zip = new (await lib('jszip'))(), digits = String(total).length;
    for (let n = 1; n <= total; n++) {
      say(`Splitting page ${n} of ${total}...`);
      zip.file(`${name}_page_${String(n).padStart(digits, '0')}.pdf`, await extract([n]));
    }
    return { msg: `${total} single page PDF files created.`, file: mk(await zip.generateAsync({ type: 'blob' }), `${name}_split.zip`) };
  });
  return (
    <>
      <Drop accept=".pdf,application/pdf" files={files} setFiles={setFiles} label="Choose a PDF file" />
      <div className="row">
        <label htmlFor="spm">What to do</label>
        <select id="spm" value={mode} onChange={(e) => setMode(e.target.value)} style={{ width: 'auto' }}>
          <option value="pick">Extract chosen pages into one PDF</option>
          <option value="each">Save every page as its own PDF (ZIP)</option>
        </select>
      </div>
      {mode === 'pick' && <input type="text" value={ranges} onChange={(e) => setRanges(e.target.value)} placeholder="Pages, for example 1-3, 5, 8-" aria-label="Pages to extract" />}
      <button className="btn" onClick={run}>Split PDF</button>
      <Out st={st} />
      {NOTE('Pages are copied as they are, so text stays selectable and quality does not change. Your original file is not modified.')}
    </>
  );
}

export function RotatePdf() {
  const [files, setFiles] = useState([]), [angle, setAngle] = useState(90), [ranges, setRanges] = useState('');
  const [st, run] = useRun(async () => {
    if (!files[0]) return CHOOSE;
    const { P, doc } = await load(files[0]), total = doc.getPageCount();
    const groups = ranges.trim() ? parseRanges(ranges, total) : [doc.getPageIndices().map((i) => i + 1)];
    if (!groups) return badRange(total);
    const pages = new Set(groups.flat());
    pages.forEach((n) => { const p = doc.getPage(n - 1); p.setRotation(P.degrees((p.getRotation().angle + angle) % 360)); });
    return { msg: `Rotated ${pages.size} of ${total} pages.`, file: mk(await pdfBlob(doc), `${base(files[0])}_rotated.pdf`) };
  });
  return (
    <>
      <Drop accept=".pdf,application/pdf" files={files} setFiles={setFiles} label="Choose a PDF file" />
      <div className="row">
        <label htmlFor="rta">Turn</label>
        <select id="rta" value={angle} onChange={(e) => setAngle(+e.target.value)} style={{ width: 'auto' }}>
          <option value={90}>90° right (clockwise)</option>
          <option value={270}>90° left (anticlockwise)</option>
          <option value={180}>180° (upside down)</option>
        </select>
      </div>
      <input type="text" value={ranges} onChange={(e) => setRanges(e.target.value)} placeholder="Pages, for example 2, 4-6 (empty = all pages)" aria-label="Pages to rotate" />
      <button className="btn" onClick={run}>Rotate PDF</button>
      <Out st={st} />
      {NOTE('The rotation is saved inside the PDF. Pages are not re-drawn, so there is no loss of quality.')}
    </>
  );
}

const LEVELS = { light: [150, 0.8], medium: [110, 0.65], strong: [80, 0.5] };
const MAX_PIXELS = 16000000;

export function CompressPdf() {
  const [files, setFiles] = useState([]), [level, setLevel] = useState('medium');
  const [st, run] = useRun(async (say) => {
    const file = files[0];
    if (!file) return CHOOSE;
    const pdf = await openPdf(file), P = await lib('pdflib'), doc = await P.PDFDocument.create();
    const [dpi, quality] = LEVELS[level];
    try {
      for (let n = 1; n <= pdf.numPages; n++) {
        say(`Compressing page ${n} of ${pdf.numPages}...`);
        const page = await pdf.getPage(n), size = page.getViewport({ scale: 1 });
        const scale = Math.min(dpi / 72, Math.sqrt(MAX_PIXELS / (size.width * size.height)));
        const vp = page.getViewport({ scale });
        const c = document.createElement('canvas'); c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        await page.render({ canvasContext: x, viewport: vp }).promise;
        const jpg = await new Promise((r) => c.toBlob(r, 'image/jpeg', quality));
        c.width = 0; page.cleanup();
        if (!jpg) throw new Error(`Page ${n} is too large for your browser to process.`);
        doc.addPage([size.width, size.height]).drawImage(await doc.embedJpg(await jpg.arrayBuffer()), { x: 0, y: 0, width: size.width, height: size.height });
      }
    } finally { pdf.destroy(); }
    const out = await pdfBlob(doc), sizes = `Before: ${formatBytes(file.size)} → After: ${formatBytes(out.size)}`;
    // A PDF that is mostly text is already small: pictures of its pages would be bigger, so nothing is offered
    if (out.size >= file.size) return { msg: `${sizes}. This PDF would not get smaller, so keep your original. A stronger level may help if the file contains photos or scans.` };
    return { msg: `${sizes} (${Math.round((1 - out.size / file.size) * 100)}% smaller).`, file: mk(out, `${base(file)}_compressed.pdf`) };
  });
  return (
    <>
      <Drop accept=".pdf,application/pdf" files={files} setFiles={setFiles} label="Choose a PDF file" />
      <div className="row">
        <label htmlFor="cpl">Compression</label>
        <select id="cpl" value={level} onChange={(e) => setLevel(e.target.value)} style={{ width: 'auto' }}>
          <option value="light">Light (best quality)</option>
          <option value="medium">Medium (recommended)</option>
          <option value="strong">Strong (smallest file)</option>
        </select>
      </div>
      <button className="btn" onClick={run}>Compress PDF</button>
      <Out st={st} />
      {NOTE('Each page is saved as a compressed picture. This works well for scans and photo heavy files, but the text can no longer be selected or searched and links stop working.')}
    </>
  );
}
