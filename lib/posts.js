// Guides. The long ones live in lib/guides.js; the ones below get extra sections from lib/guidesMore.js.
// Built and maintained by Vibeans Solutions.
import { guides } from './guides';
import { added } from './guidesMore';
import { pdfGuides } from './guidesPdf';
import { postMeta } from './postMeta';

const shorter = [
  {
    "slug": "how-to-create-permanent-qr-codes",
    "title": "How to Create Permanent QR Codes for Any Link",
    "desc": "Generate clean, static QR codes that never expire for restaurant menus, business cards, marketing flyers, and direct website links.",
    "date": "2026-10-04",
    "tool": "qr-code-generator",
    "content": [
      {
        "p": "QR codes have become an essential link between the physical world and digital experiences. From contactless restaurant menus to business cards and packaging labels, a quick camera scan connects users to websites in under a second."
      },
      {
        "h": "Why static QR codes never expire"
      },
      {
        "p": "Many commercial QR code generators create redirect links that stop working once a monthly subscription lapses. Static QR codes encode the destination URL directly into the black and white pixel matrix itself. Because there is no intermediary server, a static QR code works forever."
      },
      {
        "h": "How to generate a QR code"
      },
      {
        "ol": [
          "Type or paste your complete destination URL or contact text into the input field.",
          "Press Generate QR Code to produce the matrix pattern.",
          "Download the PNG image to your device.",
          "Embed the image in your flyer, poster, or business card layout."
        ]
      },
      {
        "h": "Best practices for physical printing"
      },
      {
        "ul": [
          "Always test the QR code with multiple smartphone cameras before printing large batches.",
          "Maintain high contrast between the foreground code and background surface (black on white is most reliable).",
          "Leave a clear quiet zone (white margin) around the outside edges of the code matrix.",
          "Ensure the printed code measures at least 2 centimeters by 2 centimeters for comfortable scanning."
        ]
      },
      {
        "p": "The DocBrio generator makes static codes of this kind, with no account and no limit on how many you create."
      }
    ]
  },
  {
    "slug": "how-to-count-words-and-reading-time",
    "title": "How to Track Word Count, Character Limits and Reading Time",
    "desc": "Monitor real time word counts, character caps, sentence metrics, and estimated speech or reading duration for essays and articles.",
    "date": "2026-10-04",
    "tool": "word-counter",
    "content": [
      {
        "p": "Whether preparing a college application essay with a strict 500 word limit, drafting a social media post, or timing a keynote presentation speech, tracking precise text length is essential for effective communication."
      },
      {
        "h": "Key metrics that matter"
      },
      {
        "ul": [
          "Word Count: Essential for academic papers, magazine articles, and freelance writing contracts.",
          "Character Count: Critical for social media platforms, meta descriptions, and character constrained forms.",
          "Sentence and Paragraph Counts: Helps identify run on thoughts and improve readability scores.",
          "Reading Time: Calculated based on the average adult silent reading pace of 200 to 250 words per minute.",
          "Speaking Time: Estimated at roughly 130 to 150 words per minute for natural speech delivery."
        ]
      },
      {
        "h": "Using the live counter tool"
      },
      {
        "ol": [
          "Paste or compose your text directly into the Word Counter workspace.",
          "Review the instant statistics updating dynamically with every keystroke.",
          "Trim or expand your copy until you hit your exact target threshold.",
          "Copy the refined text back to your manuscript or publishing platform."
        ]
      },
      {
        "p": "The counter runs in your browser and also works with Urdu text. Your writing is not sent anywhere or stored."
      }
    ]
  },
  {
    "slug": "how-to-convert-text-case-instantly",
    "title": "How to Switch Text Between Upper, Lower, Title and Sentence Case",
    "desc": "Instantly fix accidental Caps Lock text, format headlines in proper Title Case, and normalize sentences with one click formatting.",
    "date": "2026-10-05",
    "tool": "case-converter",
    "content": [
      {
        "p": "Everyone has accidentally typed an entire paragraph only to glance up and discover Caps Lock was turned on. Manually retyping all that text is frustrating and unnecessary. A smart case converter reorganizes capitalizations in milliseconds."
      },
      {
        "h": "Common text case conventions"
      },
      {
        "ul": [
          "Sentence case: Capitalizes the very first letter of each sentence while leaving remaining words lowercase.",
          "UPPERCASE: Capitalizes every single letter, ideal for legal warnings and acronyms.",
          "lowercase: Converts all characters to small letters, useful for programming variables and email normalization.",
          "Title Case: Capitalizes the initial letter of major words, adhering to publishing and headline standards."
        ]
      },
      {
        "h": "How to use the case converter"
      },
      {
        "ol": [
          "Paste your raw text into the input box.",
          "Select your desired case format button.",
          "Review the instantly transformed text in the output box.",
          "Click Copy to clipboard to paste the clean copy into your document."
        ]
      },
      {
        "p": "The converter works in your browser, and your text is not sent anywhere."
      }
    ]
  },
  {
    "slug": "how-to-convert-powerpoint-to-pdf",
    "title": "How to Convert PowerPoint Slides to Sharable PDF Handouts",
    "desc": "Transform PPTX presentations into universal PDF slide decks that open smoothly on every device without requiring Microsoft Office.",
    "date": "2026-10-06",
    "tool": "powerpoint-to-pdf",
    "content": [
      {
        "p": "Delivering or emailing a PowerPoint presentation can lead to unexpected formatting problems when the recipient does not have the exact same version of Microsoft Office or lacks custom slide fonts. Converting the presentation to a PDF avoids that, because a PDF looks the same on every device."
      },
      {
        "h": "Benefits of PDF presentations"
      },
      {
        "ul": [
          "A fixed layout: a PDF page looks the same on every device, whatever software the reader has.",
          "Universal compatibility: Opens effortlessly on mobile phones, tablets, and desktop computers without specialized apps.",
          "Print readiness: PDF slides are naturally formatted for physical distribution as student or audience handouts.",
          "Security: Prevents audience members from accidentally altering your slide data or notes."
        ]
      },
      {
        "h": "Step by step conversion instructions"
      },
      {
        "ol": [
          "Select your PowerPoint presentation (.pptx format).",
          "Drop the file into the PowerPoint to PDF converter.",
          "Wait a moment while each slide is drawn onto its own PDF page.",
          "Download your completed PDF presentation."
        ]
      },
      {
        "p": "The conversion runs in your browser, so the presentation is not uploaded."
      }
    ]
  },
  {
    "slug": "how-to-turn-pdf-into-powerpoint-slides",
    "title": "How to Turn PDF Documents into Presentation Slide Decks",
    "desc": "Turn the pages of a PDF report or handout into PowerPoint slides that you can annotate and present.",
    "date": "2026-10-06",
    "tool": "pdf-to-powerpoint",
    "content": [
      {
        "p": "When clients share quarterly reports, whitepapers, or infographics exclusively as PDF files, building an executive summary presentation from scratch can be challenging. Converting the PDF directly into PowerPoint slides saves considerable preparation time."
      },
      {
        "h": "How the transformation works"
      },
      {
        "p": "The PDF to PowerPoint converter reads every page of your document and constructs a matching slide canvas in a fresh .pptx workbook. Each page is mapped onto a clean slide backdrop, allowing you to layer text boxes, highlight arrows, and presentation bullet points over the original material."
      },
      {
        "h": "How to convert your PDF into slides"
      },
      {
        "ol": [
          "Select the PDF document you want to turn into a slide presentation.",
          "Press Convert to PowerPoint in your browser.",
          "Download the generated .pptx slide deck.",
          "Open the file in PowerPoint, Google Slides, or Apple Keynote to add speaker notes and commentary."
        ]
      },
      {
        "h": "Enhancing converted slides"
      },
      {
        "ul": [
          "Add clean headline boxes above charts to provide executive context.",
          "Draw subtle highlighting rectangles around key metrics and revenue numbers.",
          "Incorporate transition effects to guide audience focus during live presentations."
        ]
      },
      {
        "p": "Because the conversion runs in your browser, the document is not uploaded."
      }
    ]
  },
  {
    "slug": "how-to-edit-and-whiteout-pdf-pages",
    "title": "How to Edit PDF Text, Draw Annotations and Whiteout Mistakes",
    "desc": "Fill in forms, cover small mistakes with whiteout and draw on PDF pages in your browser, and learn why whiteout is not redaction.",
    "date": "2026-10-06",
    "tool": "edit-pdf",
    "content": [
      {
        "p": "Need to fill in a PDF form that has no fillable fields, add a date, or cover a small typing mistake? You do not need an expensive PDF editing subscription to make quick changes."
      },
      {
        "h": "Key editing capabilities"
      },
      {
        "ul": [
          "Text Insertion: Click anywhere on a page to insert custom typography, fill out form lines, or add dates.",
          "Whiteout: Draw white rectangles over mistakes or outdated details. This covers them visually and does not delete what is underneath.",
          "Freehand Annotation: Draw sketches, checkmarks, arrows, and corrections using your mouse or touchscreen stylus."
        ]
      },
      {
        "h": "How to edit your PDF online"
      },
      {
        "ol": [
          "Upload your PDF to the Edit PDF canvas.",
          "Choose Text, Whiteout, or Draw from the top toolbar.",
          "Click or drag on the page to apply your modifications.",
          "Click Save PDF to download your updated document."
        ]
      },
      {
        "p": "Editing takes place in your browser, and the document is not uploaded."
      }
    ]
  },
  {
    "slug": "how-to-crop-pdf-pages-and-margins",
    "title": "How to Crop PDF Pages and Trim Unwanted Margins Free",
    "desc": "Cut away excess white borders, isolate specific tables or diagrams, and optimize PDF documents for comfortable mobile reading.",
    "date": "2026-10-06",
    "tool": "crop-pdf",
    "content": [
      {
        "p": "Many PDF documents, especially academic papers and scanned book chapters, feature wide blank margins that make reading on mobile phones or digital book readers uncomfortable. Cropping trims these margins to maximize readable screen area."
      },
      {
        "h": "When cropping PDFs is valuable"
      },
      {
        "ul": [
          "Trimming excess white margins for improved reading on tablets and digital book readers.",
          "Extracting a single diagram, table, or concert ticket from an entire page.",
          "Removing unwanted scanner edges, dark punch hole borders, and header lines.",
          "Formatting document pages uniformly for clean booklet printing."
        ]
      },
      {
        "h": "How to crop your PDF pages"
      },
      {
        "ol": [
          "Open the Crop PDF tool and load your document.",
          "Drag a crop box over the specific area of the page you wish to retain.",
          "Choose whether to apply the crop boundary to just the current page or across all pages.",
          "Click Crop PDF and download the trimmed result."
        ]
      },
      {
        "p": "Text inside the cropped area stays sharp and selectable, because the page is not turned into a picture."
      }
    ]
  },
  {
    "slug": "how-to-verify-email-addresses-online",
    "title": "How to Check an Email Address Before You Send",
    "desc": "What an email check can and cannot prove, which data leaves your browser during the lookup, and how to use the result sensibly.",
    "date": "2026-10-07",
    "tool": "email-verifier",
    "content": [
      {
        "p": "Sending emails to invalid, non-existent, or disposable addresses damages sender reputation and causes high bounce rates. Verifying an email address before sending helps keep your communication clean and professional."
      },
      {
        "h": "What makes an email address valid"
      },
      {
        "ul": [
          "RFC 5322 Syntax: The mailbox and domain follow standard formatting standards with valid characters and structure.",
          "Live Domain Resolution: The website domain actually exists on global DNS servers and is active.",
          "Mail Exchange (MX) Configuration: The domain administrator has configured active mail exchange servers ready to accept inbound emails.",
          "Disposable Filter: The domain is not an expiring burner inbox created for temporary throwaway use.",
          "Mailbox Identity: Determining whether the address belongs to an individual person or an organizational role mailbox."
        ]
      },
      {
        "h": "How the DocBrio checker works"
      },
      {
        "p": "The format check and the disposable domain check run in your browser. To see whether the domain has mail servers, the browser asks a public DNS service, and for that it sends the domain name only. The section on what leaves your browser, further down, explains this in detail."
      },
      {
        "h": "Step by step email verification"
      },
      {
        "ol": [
          "Enter or paste the email address you want to check.",
          "Click Verify Email Address or press Enter.",
          "Read the result of each check and the estimated score.",
          "Look at the suggested first and last name, which is a guess from the address.",
          "Use the direct website link to visit the associated organization domain.",
          "Review the detected email service provider, from Google Workspace to Microsoft 365 or custom corporate servers."
        ]
      },
      {
        "p": "Used with these limits in mind, a quick check catches typing errors and dead domains before they turn into bounced messages."
      }
    ]
  }
];

// Newest first: the home page shows the first three
export const posts = [
  ...pdfGuides,
  ...guides,
  ...shorter.map((p) => ({ ...p, updated: '2026-10-10', content: [...p.content, ...(added[p.slug] || [])] })),
].map((p) => ({ ...p, ...postMeta[p.slug] }));

export const getPost = (s) => posts.find((p) => p.slug === s);
