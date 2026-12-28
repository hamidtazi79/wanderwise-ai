import type { jsPDF } from 'jspdf';

import type { GenerateSmartItineraryOutput } from '@/ai/flows/generate-smart-itineraries';

type PdfTrip = {
  destination: string;
  duration: number;
  budgetLabel: string;
  interests: string[];
  itinerary: GenerateSmartItineraryOutput;
};

type Color = [number, number, number];

const FONT = 'DejaVu';
const PAGE = { width: 210, height: 297, margin: 18, bottom: 22 };
const CONTENT_WIDTH = PAGE.width - PAGE.margin * 2;

const INK: Color = [15, 23, 42];
const MUTED: Color = [90, 102, 120];
const ACCENT: Color = [2, 132, 199];
const LINE: Color = [214, 221, 230];

/**
 * The PDF's built-in fonts only cover basic letters, so load one that also
 * draws names such as "Łódź", "Ōsaka" and "Αθήνα".
 */
async function loadFont(pdf: jsPDF, file: string, style: 'normal' | 'bold') {
  const response = await fetch(`/fonts/${file}`);

  if (!response.ok) {
    throw new Error(`Could not load ${file}`);
  }

  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = '';

  for (let start = 0; start < bytes.length; start += 8192) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 8192));
  }

  pdf.addFileToVFS(file, btoa(binary));
  pdf.addFont(file, FONT, style);
}

function formatCost(value: number) {
  return value > 0 ? `About $${Math.round(value).toLocaleString('en-US')}` : 'Free';
}

function mapsUrl(place: string, destination: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place}, ${destination}`
  )}`;
}

export async function createItineraryPdf(trip: PdfTrip) {
  const { jsPDF: PdfDocument } = await import('jspdf');
  const pdf = new PdfDocument({ unit: 'mm', format: 'a4', compress: true });

  await Promise.all([
    loadFont(pdf, 'DejaVuSans.ttf', 'normal'),
    loadFont(pdf, 'DejaVuSans-Bold.ttf', 'bold'),
  ]);

  let y = PAGE.margin;

  const setFont = (size: number, style: 'normal' | 'bold', color: Color) => {
    pdf.setFont(FONT, style);
    pdf.setFontSize(size);
    pdf.setTextColor(...color);
  };

  const lineHeight = (size: number) => size * 0.3528 * 1.45;

  const wrap = (text: string, size: number, style: 'normal' | 'bold', width: number) => {
    setFont(size, style, INK);
    return pdf.splitTextToSize(text, width) as string[];
  };

  /** Starts a new page if the next block does not fit on this one. */
  const reserve = (height: number) => {
    if (y + height > PAGE.height - PAGE.bottom) {
      pdf.addPage();
      y = PAGE.margin;
    }
  };

  const write = (
    text: string,
    size: number,
    style: 'normal' | 'bold',
    color: Color,
    width = CONTENT_WIDTH
  ) => {
    for (const line of wrap(text, size, style, width)) {
      reserve(lineHeight(size));
      setFont(size, style, color);
      pdf.text(line, PAGE.margin, y, { baseline: 'top' });
      y += lineHeight(size);
    }
  };

  const heading = (text: string, spaceForNext: number) => {
    y += 4;
    reserve(lineHeight(14) + spaceForNext);
    write(text, 14, 'bold', INK);
    pdf.setDrawColor(...LINE);
    pdf.setLineWidth(0.3);
    pdf.line(PAGE.margin, y + 1, PAGE.width - PAGE.margin, y + 1);
    y += 5;
  };

  // Title
  write('WANDERWISE AI', 9, 'bold', ACCENT);
  y += 2;
  write(trip.destination, 26, 'bold', INK);
  y += 1;
  write(
    [
      `${trip.duration} ${trip.duration === 1 ? 'day' : 'days'}`,
      trip.budgetLabel,
      trip.interests.join(', '),
    ]
      .filter(Boolean)
      .join('  ·  '),
    10,
    'normal',
    MUTED
  );
  y += 4;
  write(trip.itinerary.overview, 10, 'normal', INK);
  y += 2;
  write(
    'Prices are AI-generated estimates in US dollars. Check opening times, prices, and entry requirements before you travel.',
    8.5,
    'normal',
    MUTED
  );

  // Days
  for (const day of trip.itinerary.days) {
    heading(`Day ${day.day}: ${day.title}`, 28);

    const parts = [
      ['Morning', day.morning],
      ['Afternoon', day.afternoon],
      ['Evening', day.evening],
    ] as const;

    for (const [label, activities] of parts) {
      activities.forEach((activity, index) => {
        const costWidth = 34;
        const titleLines = wrap(activity.activity, 11, 'bold', CONTENT_WIDTH - costWidth);
        const textLines = activity.description
          ? wrap(activity.description, 9.5, 'normal', CONTENT_WIDTH)
          : [];

        reserve(
          (index === 0 ? lineHeight(9) + 1 : 0) +
            titleLines.length * lineHeight(11) +
            textLines.length * lineHeight(9.5) +
            lineHeight(9)
        );

        if (index === 0) {
          write(label.toUpperCase(), 8, 'bold', ACCENT);
          y += 0.5;
        }

        setFont(9, 'normal', MUTED);
        pdf.text(formatCost(Number(activity.cost) || 0), PAGE.width - PAGE.margin, y + 0.4, {
          align: 'right',
          baseline: 'top',
        });

        write(activity.activity, 11, 'bold', INK, CONTENT_WIDTH - costWidth);
        if (activity.description) {
          write(activity.description, 9.5, 'normal', INK);
        }

        if (activity.location) {
          const [place] = wrap(activity.location, 9, 'normal', CONTENT_WIDTH - 40);
          const label = `${place} - open in Google Maps`;

          setFont(9, 'normal', ACCENT);
          pdf.text(label, PAGE.margin, y, { baseline: 'top' });
          pdf.link(PAGE.margin, y, pdf.getTextWidth(label), lineHeight(9), {
            url: mapsUrl(activity.location, trip.destination),
          });
          y += lineHeight(9);
        }

        y += 3.5;
      });
    }
  }

  // Hotels
  if (trip.itinerary.hotelRecommendations?.length) {
    heading('Where to stay', 24);

    for (const hotel of trip.itinerary.hotelRecommendations) {
      const textLines = wrap(hotel.description, 9.5, 'normal', CONTENT_WIDTH);
      reserve(lineHeight(11) * 2 + textLines.length * lineHeight(9.5));

      write(`${hotel.category}: ${hotel.area}`, 11, 'bold', INK);
      write(`From about $${Math.round(hotel.pricePerNight)} a night`, 9, 'normal', MUTED);
      write(hotel.description, 9.5, 'normal', INK);
      y += 3.5;
    }
  }

  // Footer on every page
  const pageCount = pdf.getNumberOfPages();

  for (let page = 1; page <= pageCount; page += 1) {
    pdf.setPage(page);
    setFont(8, 'normal', MUTED);
    pdf.text('www.wanderwise.uk', PAGE.margin, PAGE.height - 11);
    pdf.text(`${page} / ${pageCount}`, PAGE.width - PAGE.margin, PAGE.height - 11, {
      align: 'right',
    });
  }

  return pdf;
}

export async function downloadItineraryPdf(trip: PdfTrip) {
  const pdf = await createItineraryPdf(trip);
  const fileName = trip.destination.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

  pdf.save(`${fileName || 'Trip'}-itinerary.pdf`);
}
