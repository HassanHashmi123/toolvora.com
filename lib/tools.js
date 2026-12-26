import { imagePages } from './imagePages';
import { pdfPages } from './pdfPages';
// No trailing slash, so `${SITE}/path` never ends up with a double slash
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://docbrio.me').replace(/\/+$/, '');
export const BRAND = 'DocBrio';
// A page's openGraph replaces the layout's whole object, so each page passes every field
export const OG_IMAGE = { url: '/og.png', width: 1200, height: 630, alt: 'DocBrio: free PDF and document tools that run in your browser' };
export const og = (title, description, path, type = 'website') => ({ title: `${title} | ${BRAND}`, description, url: path, siteName: BRAND, type, images: [OG_IMAGE] });
// Date of the last real change to the page text, used in sitemap.xml
export const UPDATED = '2026-12-26';
export const tools = [
{ slug:'pdf-to-word', name:'PDF to Word', badge:'PDF', cls:'b-pdf', cat:'Convert' },
{ slug:'pdf-to-excel', name:'PDF to Excel', badge:'XLS', cls:'b-xls', cat:'Convert' },
{ slug:'word-to-pdf', name:'Word to PDF', badge:'DOC', cls:'b-doc', cat:'Convert' },
{ slug:'merge-pdf', name:'Merge PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'compress-pdf', name:'Compress PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'split-pdf', name:'Split PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'rotate-pdf', name:'Rotate PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'image-compressor', name:'Image Compressor', badge:'IMG', cls:'b-img', cat:'Image',
  sub:'Make a photo or screenshot smaller by saving it as a JPG at the quality you choose.' },
{ slug:'background-remover', name:'Background Remover', badge:'BG', cls:'b-img', cat:'Image',
  title:'Background Remover: Cut Out a Photo Subject', desc:'Remove the background of a photo and download the subject as a transparent PNG, or on a white or coloured background. The picture is not uploaded.',
  sub:'Remove the background of a photo and keep the person or object.',
  about:[
    'Cutting a person or a product out of a photo by hand takes patience and an image editor. This tool does the first pass for you: it finds the main subject of the picture, makes everything else transparent, and gives you a PNG file to download.',
    'The work is done by a small image model called U2-Net, which was trained to tell the main subject of a picture apart from what is behind it. The model runs inside your browser. The first time you press the button, your browser downloads the model and the program that runs it, about 7 MB together, and then your device does the calculation. Your photo is not sent to DocBrio or to anyone else.',
    'To decide what belongs to the subject, the model looks at a small copy of your picture, 320 pixels wide and high, and the result is then enlarged to the full size of the photo. That keeps the tool fast enough for a phone, but it also explains its limits. Large, clear shapes such as a person, a bottle, a shoe or a car come out well. Very fine details, for example single strands of hair, fur, lace or the spokes of a bicycle wheel, are too small for the model to see and are often cut off or left with a soft edge.',
    'After the background is removed you can choose what goes behind the subject. Transparent keeps the cut out as it is, ready to be placed on any design. White gives the plain background that many application forms and online shops ask for. Colour lets you pick any other shade. The download is always a PNG, because JPG cannot store transparency.',
    'The picture you start with matters more than any setting. Results are best when there is one subject, it is in focus, and its colours differ from the background: a person in a dark shirt against a light wall, or a product on a table. When the subject and the background have similar colours, or when several objects compete for attention, the model may keep the wrong part or remove a piece of the subject.',
    'Always look at the preview before you use the picture. The chequered pattern in the preview shows the transparent areas, so missing or leftover parts are easy to spot.',
  ],
  when:'Use it for product photos for an online listing, a profile picture on a plain background, a logo or sticker cut from a photo, or a first rough cut that you will tidy in an image editor. It is a quick helper for everyday pictures, not a replacement for careful manual work.',
  limits:'There is no brush to correct the result by hand. Loose hair, fur, glass and other fine or see through details are often lost. Pictures larger than 2560 pixels on their longest side are made smaller. The tool handles one picture at a time, and the result is always a PNG. If your passport or identity photo must meet official rules, check the result carefully, because an uneven edge can get a photo rejected.',
  how:['Choose one photo. A picture with a single, clear subject works best.','Press Remove Background. The first time, wait while the model is downloaded.','Check the preview. The chequered areas are transparent.','Under New background choose Transparent, White or Colour.','Press Download PNG.'],
  faq:[['Is my photo sent to a server to remove the background?','No. The model is downloaded to your browser and runs on your device. The photo itself does not leave it.'],['Why is part of the hair or the edge missing?','The model studies a small 320 pixel copy of the picture, so details thinner than a few pixels at that size cannot be seen. A photo with the subject large in the frame and a plain, contrasting background gives a cleaner edge.'],['Why does the first use take longer?','The model and the program that runs it, about 7 MB together, have to be downloaded once. Your browser usually keeps them, so later pictures start faster.'],['Can I get a white background for a form photo?','Yes. Choose White under New background after the background has been removed. Check the size and the other rules of the form yourself, because this tool does not crop or resize to an official format.'],['Why is the result a PNG and not a JPG?','Only PNG can store transparent areas. If you chose a white or coloured background and need a JPG, convert the file with PNG to JPG.']],
  links:[['png-to-jpg','turns the result into a JPG when you chose a white or coloured background'],['png-to-webp','makes a transparent cut out lighter for a website'],['object-remover','removes one small thing from a photo and keeps the rest of the background']],
  guide:['jpg-vs-png-vs-webp','JPG, PNG or WebP: which format keeps a transparent background'] },
{ slug:'object-remover', name:'Object Remover', badge:'OBJ', cls:'b-img', cat:'Image',
  title:'Object Remover: Erase Unwanted Things', desc:'Paint over a small unwanted object in a photo and fill the gap from the surrounding colours. Works in your browser, and the picture is not uploaded.',
  sub:'Paint over a small unwanted object and fill the gap from its surroundings.',
  about:[
    'A good photo is often spoiled by one small thing: a date stamp in the corner, a spot of dust on the lens, a wire across the sky, a piece of litter on the grass. This tool lets you paint over that thing and fills the gap with colours taken from around it.',
    'It is important to know how the filling works, because it decides what the tool is good at. No artificial intelligence is involved, and the tool has no idea what was behind the object. It starts at the edge of the area you painted and works inwards, giving every pixel a blend of the nearest pixels that are already known. Then it smooths the result and adds a little grain, matched to the grain of the photo around it, so the patch does not look like plastic.',
    'This means the tool continues colours, but it does not invent detail. Where the surroundings are plain or softly blurred, such as sky, a painted wall, sand, water, a road or an out of focus background, the filled area blends in and is hard to find afterwards. Where the surroundings have a clear pattern, such as bricks, a fence, printed fabric, text or a face, the filled area comes out as a smooth smear, and the missing pattern makes it easy to notice.',
    'Size matters in the same way. A small object leaves a small gap, and a small gap is filled from pixels that are close by and very similar. A large object leaves a gap whose middle is far from any real pixel, so the result looks more and more like a soft blur. As a rule of thumb, things that cover a small part of the picture work, and things that cover a large part do not.',
    'You do not have to be exact when you paint. Cover the whole object and a thin rim around it, including its shadow if it has one. The tool also widens your marks by a few pixels on its own, so the soft outline of the object is included. If a trace is still visible after the first try, paint over the trace and press Remove again. Undo takes back the last ten steps, one at a time.',
    'Everything happens on your device. When you download, a picture that came in as a JPG is saved as a JPG at high quality, and any other picture is saved as a PNG.',
  ],
  when:'Use it for small flaws on a calm background: a date stamp, dust spots and scratches on a scan, a skin blemish, a power line against the sky, a small object on a floor or a beach. For large objects, or for anything in front of a detailed background, a photo editor with a clone tool or an AI based service will give a better result.',
  limits:'The fill is smooth, so it cannot rebuild patterns, edges, text or faces behind the object. Large marked areas look blurred. Pictures larger than 3000 pixels on their longest side are made smaller. Undo remembers ten steps. Please use it only on pictures that are yours or that you are allowed to edit. Removing a watermark or a credit from someone else’s picture can break copyright law.',
  how:['Choose one image.','Set the brush size so that it is a little wider than the object.','Paint over the object and its shadow. Press Clear marks if you want to start the marking again.','Press Remove and look at the result. Repeat for anything that is still visible, or press Undo.','Press Download to save the picture.'],
  faq:[['Does this tool use AI to fill the gap?','No. It blends the colours that surround the marked area and adds matching grain. That is why it works on plain backgrounds and not on detailed ones.'],['Why does the filled area look blurred?','The background around the object has detail, or the marked area is large. The tool can continue colours but cannot recreate a pattern. Try marking a smaller area, closer to the outline of the object.'],['Can I remove a person from a photo?','Only when the person is small in the picture and stands in front of something plain, such as sky or sand. A person in front of buildings or trees will leave a visible smear.'],['May I use it to remove a watermark?','Only from a picture that is your own or that you have permission to edit. A watermark usually shows who owns a picture, and removing it from someone else’s work can be against the law.'],['Is the quality of the rest of the picture changed?','The pixels outside the marked area are not changed. When the file is saved as a JPG it is compressed once more at high quality, which is a very small change.']],
  links:[['background-remover','removes the whole background instead of one object'],['image-compressor','makes the edited photo smaller for an upload form'],['jpg-to-png','gives you a PNG copy first, so repeated edits and saves do not wear the picture down']],
  guide:['reduce-image-size-without-losing-quality','How to get an image under an upload limit'] },
{ slug:'qr-code-generator', name:'QR Code Generator', badge:'QR', cls:'b-qr', cat:'Generators' },
{ slug:'word-counter', name:'Word Counter', badge:'TXT', cls:'b-txt', cat:'Text' },
{ slug:'case-converter', name:'Case Converter', badge:'Aa', cls:'b-txt', cat:'Text' },
{ slug:'password-generator', name:'Password Generator', badge:'***', cls:'b-qr', cat:'Generators' },
{ slug:'email-verifier', name:'Email Verifier', badge:'EMAIL', cls:'b-qr', cat:'Generators',
  title:'Email Verifier: Check Format and Mail Domain', desc:'Check if an email address is written correctly and if its domain can receive mail. Only the domain name is looked up through public DNS.',
  sub:'Check the format of an email address and whether its domain can receive mail.',
  about:'This tool runs three checks on an email address. It checks that the address is written in a valid format. It compares the domain with a built in list of known disposable mail services. And it looks up the mail server (MX) records of the domain to see whether that domain is set up to receive email at all. From the result it also guesses the mail provider, such as Gmail, Google Workspace or Microsoft 365, and suggests a likely first and last name from the part before the @ sign. Please read the result for what it is: a domain that accepts mail does not prove that one particular mailbox exists. No tool can confirm that without actually sending a message, and this tool never sends one. How your data is handled: the format check, the disposable list and the name guess run in your browser. For the mail server lookup, your browser sends the domain part of the address (for example example.com, never the part before the @) to the public DNS service of Google, and to the one of Cloudflare if Google does not answer. DocBrio itself does not receive or store the address.',
  how:['Type or paste one email address.','Press Verify Email Address or the Enter key.','Read the result: format, disposable check, mail servers of the domain, likely provider and the suggested name.'],
  faq:[['Does this prove that the mailbox exists?','No. It shows that the address is correctly written and that its domain has mail servers. Whether that exact mailbox exists can only be known by sending a message, which this tool does not do.'],['Does any of my input leave my browser?','Yes, one part. The domain after the @ sign is sent to the public DNS service of Google (dns.google), or of Cloudflare as a fallback, to look up its mail servers. The part before the @ sign is not sent anywhere, and DocBrio does not store the address.'],['Does the owner of the address get a message?','No. Nothing is sent to the address or to its mail server.'],['How reliable is the suggested name?','It is a guess based on common patterns such as first.last. Treat it as a hint and not as a fact.']] },
{ slug:'jpg-to-pdf', name:'JPG to PDF', badge:'PDF', cls:'b-pdf', cat:'Convert',
  title:'JPG to PDF Converter: Combine Photos into One PDF', desc:'Turn one or more JPG photos into a single PDF, one photo per page, in the order you choose. Free, no signup, and the images are not uploaded.',
  sub:'Put one or more JPG photos into a single PDF, one photo per page.',
  about:[
    'Job portals, university admission forms and visa applications often ask for one PDF file, while what you have is a handful of photos taken with your phone: the two sides of an identity card, the pages of a certificate, a signed form. This tool puts those photos into a single PDF, one photo on each page, in the order you choose.',
    'The tool tries not to touch your pictures. A JPG that is stored the right way up is placed in the PDF exactly as it is, without being compressed a second time, so it loses no quality. As a result the PDF is about as large as the photos added together.',
    'Phone photos are a special case. Many cameras store the picture sideways and add a small note that tells viewers how to turn it. A PDF does not read that note, which is why photos sometimes end up lying on their side in a PDF. When a photo carries such a note, this tool turns the picture upright and saves it again as a high quality JPG before it goes onto the page.',
    'You decide what the pages look like. With A4 or US Letter, every page becomes portrait or landscape to match the shape of its photo, and the photo is scaled to fill the page without being stretched. Same as image makes each page exactly as large as its picture, which suits screenshots and anything that will only be read on a screen. The White margin option leaves a border of about one centimetre, which helps when the PDF will be printed.',
    'Check the order before you press Create PDF. When you choose more than one file, a list appears under the box with a small preview of each picture, and the Up and Down buttons move a page to the right place.',
    'Two things are worth knowing about the result. First, the pages are pictures. You can read them, but you cannot select, copy or search the text, because the tool does not recognise letters. Second, size adds up quickly: ten phone photos of four megabytes each make a PDF of about forty megabytes, which is more than many upload forms accept. If you have a limit to meet, make the photos smaller before you combine them.',
  ],
  when:'Use it when a form or an office wants a single PDF and you only have photos or scans as separate JPG files. It also helps when you want to send several pictures as one attachment that opens in the same order for everyone.',
  limits:'The tool does not crop, straighten or brighten photos, so do that in your phone gallery first. The text on the pages is not searchable, and there is no setting to make the PDF smaller. Images of other types, such as PNG or WebP, can be dropped onto the box as well. They are saved as JPG inside the PDF, so transparent areas turn white. How many photos you can combine depends on the memory of your device.',
  how:['Choose your JPG images, or drag them onto the box.','If you chose more than one, use Up and Down in the list to put the pages in order.','Pick a page size: A4, US Letter or Same as image. Tick White margin if you plan to print.','Press Create PDF.','Download the PDF and open it once to check every page.'],
  faq:[['Does putting a JPG into a PDF reduce its quality?','Not for a JPG that is stored upright: it is placed in the PDF unchanged. A photo that has to be turned upright first is saved again as a JPG at high quality, which changes it very slightly.'],['Why is my PDF so large?','The photos are kept at full quality, so the PDF is about as large as all of them together. Make the photos smaller first, for example with the Image Compressor, and then create the PDF again.'],['Can I change the order of the pages?','Yes. When you choose several images, a list with Up and Down buttons appears. The PDF follows that list from top to bottom.'],['Can I search or copy the text in the PDF?','No. Each page is a picture. DocBrio cannot turn the pictures of text back into text yet.'],['Which page size should I choose?','A4 for documents that will be printed or sent to an office in most countries, US Letter for the United States and Canada, and Same as image for screenshots that will only be read on a screen.']],
  links:[['image-compressor','makes a photo smaller before you add it, when the PDF has to stay under an upload limit'],['merge-pdf','joins the new PDF with PDF files you already have'],['pdf-to-jpg','does the opposite and saves the pages of a PDF as pictures']],
  guide:['how-to-merge-pdf-files-without-software','How to merge PDF files into one document'] },
{ slug:'pdf-to-jpg', name:'PDF to JPG', badge:'JPG', cls:'b-img', cat:'Convert',
  title:'PDF to JPG Converter: Save PDF Pages as Images', desc:'Save every page of a PDF as a JPG picture at 100, 150 or 300 DPI. Download single pages or all of them as a ZIP. Free, and the file is not uploaded.',
  sub:'Save every page of a PDF as a JPG picture.',
  about:[
    'A PDF is easy to read but awkward to reuse. You cannot post a page in a chat app as a picture, put it on a slide, or upload it to a form that accepts images only. This tool draws every page of a PDF and saves each one as a separate JPG picture.',
    'The Resolution setting decides how many pixels each picture gets. It is measured in dots per inch of the page. At 100 DPI an A4 page becomes about 830 by 1170 pixels, at 150 DPI about 1240 by 1750, and at 300 DPI about 2480 by 3510. Going from 100 to 300 DPI means nine times as many pixels, so the files grow quickly.',
    'Screen is enough for reading on a phone or sending in a chat. Standard is a sensible default for slides, documents and most upload forms. Print is meant for paper and for pages with very small text, and it takes longer because each page has many more pixels to draw.',
    'JPG is a lossy format that was built for photographs. The tool saves at a high quality setting, and at Standard or Print the text of an ordinary page is easy to read. Even so, if you zoom far into a picture you can find faint marks around letters and thin lines, because that is how JPG treats sharp edges. Empty areas of a page come out white, since JPG has no transparency.',
    'The file names follow the name of the PDF with the page number at the end, for example report_page_03.jpg, so the pictures stay in order in a folder. Each result is listed with a preview, its size in pixels and its file size. When the PDF has more than one page, one button downloads all pictures together as a ZIP file.',
    'Keep in mind what changes. A page saved as a picture no longer contains text you can select, search or copy, and its links stop working. The tool saves whole pages. It does not pull out the individual photos that are placed inside a PDF. And the PDF must open without a password.',
  ],
  when:'Use it when you need a page as a picture: to share one page of a report in a chat, to place a page on a slide or in a document, to post a certificate or a flyer on social media, or to send a page to a form that accepts JPG but not PDF.',
  limits:'It saves whole pages and cannot extract the separate photos inside a PDF. The text in the pictures cannot be selected or searched. Password protected PDFs cannot be opened. Pages that are extremely large are saved at a lower resolution than you chose, because browsers limit how big a picture they can draw, and the tool tells you when that happens. Long documents at Print resolution need a lot of memory, especially on phones.',
  how:['Choose one PDF file.','Pick a resolution. Standard suits most uses.','Press Convert to JPG and wait while the pages are drawn one after another.','Check the previews, then download single pages or press Download all as ZIP.'],
  faq:[['Can I convert only one page of the PDF?','The tool converts all pages, and each page gets its own Download button, so you can save just the one you need.'],['Why does the text look slightly soft when I zoom in?','JPG stores sharp edges less exactly than a PDF does, and a picture has a fixed number of pixels. Choose Print (300 DPI) for sharper letters.'],['Can it take the photos out of a PDF?','No. It saves a picture of each whole page, including the text and the margins around a photo.'],['Why are the JPG files together larger than the PDF?','A PDF stores text as letters and shapes, which takes little space. A picture has to store every pixel of the page, so pictures of a text document are often larger than the PDF they came from. A lower resolution gives smaller files.'],['Is my PDF changed by the conversion?','No. The tool only reads the PDF. The file on your device stays as it is.']],
  links:[['jpg-to-pdf','does the opposite and puts pictures back into one PDF'],['pdf-to-powerpoint','places every page on its own slide directly, without saving pictures first'],['image-compressor','makes a page picture smaller when a form has a size limit']],
  guide:['jpg-vs-png-vs-webp','JPG, PNG or WebP: which format fits which picture'] },
{ slug:'powerpoint-to-pdf', name:'PowerPoint to PDF', badge:'PPT', cls:'b-ppt', cat:'Convert' },
{ slug:'pdf-to-powerpoint', name:'PDF to PowerPoint', badge:'PPT', cls:'b-ppt', cat:'Convert' },
{ slug:'edit-pdf', name:'Edit PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'sign-pdf', name:'Sign PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
{ slug:'crop-pdf', name:'Crop PDF', badge:'PDF', cls:'b-pdf', cat:'PDF' },
];
// Image format converters: one page per pair. Their page text is in lib/imagePages.js
const FMT = { png:'PNG', jpg:'JPG', webp:'WebP', avif:'AVIF', ico:'ICO' };
// One-line text for the cards on the home page and /tools/ (the tool pages keep their own text)
const CARD = {
  'ico-to-png':'Turn a favicon or icon file into a PNG you can edit or reuse',
  'png-to-ico':'Make a favicon file for your website from a PNG logo',
  'webp-to-png':'Open WebP pictures in programs that only accept PNG',
  'png-to-webp':'Make a small, web-ready WebP from a PNG',
  'avif-to-png':'Open AVIF photos in apps and editors that do not support them',
  'png-to-avif':'Save a PNG as a very small AVIF for faster pages',
  'jpg-to-png':'Get a PNG copy of a photo to edit without more quality loss',
  'png-to-jpg':'Shrink a PNG into a JPG for forms and email attachments',
  'jpg-to-ico':'Use a photo or logo as a favicon or Windows icon',
  'ico-to-jpg':'Save an icon as a plain JPG picture to share or print',
  'webp-to-jpg':'Save a WebP picture as a JPG that any device can open',
  'jpg-to-webp':'Cut the size of a JPG photo for your website with WebP',
};
const pairs = [['ico','png'],['png','ico'],['webp','png'],['png','webp'],['avif','png'],['png','avif'],['jpg','png'],['png','jpg'],['jpg','ico'],['ico','jpg'],['webp','jpg'],['jpg','webp']];
pairs.forEach(([a, b]) => tools.push({ slug:`${a}-to-${b}`, name:`${FMT[a]} to ${FMT[b]}`, badge:FMT[b].toUpperCase(), cls:'b-img', cat:'Image',
  sub:`Convert ${FMT[a]} images to ${FMT[b]} format.`, card:CARD[`${a}-${b}`] }));
tools.forEach((t) => Object.assign(t, imagePages[t.slug], pdfPages[t.slug]));
// Announced but not built yet. Set SHOW_SOON to true to switch them on: they then get a "coming soon" page
// (noindex, not in the sitemap, not in the tool count). While it is false they do not exist on the site at all.
const SHOW_SOON = false;
const soonAll = [
{ slug:'image-to-text', name:'Image to Text', badge:'OCR', cls:'b-img', cat:'Image', soon:true,
  title:'Image to Text (Coming Soon)', desc:'A tool that reads the text in a photo or screenshot so you can copy it. It is not available yet.',
  sub:'Read the text in a photo or screenshot and copy it.',
  plan:'Image to Text will read the words in a photo, a scan or a screenshot and give them to you as text that you can copy and edit. Like the other DocBrio tools, it is planned to work in your browser, so the picture is not uploaded.',
  links:['pdf-to-word','jpg-to-pdf','image-compressor'] },
{ slug:'mp4-to-mp3', name:'MP4 to MP3', badge:'MP3', cls:'b-ppt', cat:'Convert', soon:true,
  title:'MP4 to MP3 (Coming Soon)', desc:'A tool that saves the sound of an MP4 video as an MP3 audio file. It is not available yet.',
  sub:'Save the sound of an MP4 video as an MP3 file.',
  plan:'MP4 to MP3 will take the sound of a video file and save it as an MP3 that you can listen to in any music player. It is planned to work in your browser, so the video is not uploaded.',
  links:['pdf-to-jpg','jpg-to-pdf','image-compressor'] },
{ slug:'short-to-long-description', name:'Short to Long Description', badge:'TXT', cls:'b-txt', cat:'Text', soon:true,
  title:'Short to Long Description (Coming Soon)', desc:'A tool that turns a short description into a longer, more detailed one. It is not available yet.',
  sub:'Turn a short description into a longer, more detailed one.',
  plan:'Short to Long Description will take a few words about a product, a service or a post and write a longer description from them, which you can then edit to suit your needs.',
  links:['word-counter','case-converter'] },
];
export const soon = SHOW_SOON ? soonAll : [];
export const getTool = (s) => tools.find((t) => t.slug === s) || soon.find((t) => t.slug === s);
