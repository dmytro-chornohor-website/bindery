/**
 * PDF built in the browser — no server. Loaded only when the user clicks "Download PDF".
 * Embeds the brand fonts (Newsreader for the book, Plus Jakarta Sans for labels), which also cover
 * accented Latin and Vietnamese; emoji are dropped because no font in the PDF can draw them.
 */
import { Document, Font, Image, Page, pdf, StyleSheet, Text, View } from "@react-pdf/renderer";
import { type Block, shows } from "@/lib/book";
import { ART_TONE, MOODS } from "@/content/catalog";
import { color, coverArt } from "@/design/tokens";
import type { SharedBook } from "./share";

// No automatic hyphenation: "Gar-den" on a cover looks broken.
Font.registerHyphenationCallback((word) => [word]);

const SERIF = "Newsreader";
const SANS = "Jakarta";

let fontsFor = "";
function registerFonts(origin: string) {
  if (fontsFor === origin) return;
  fontsFor = origin;
  Font.register({
    family: SERIF,
    fonts: [
      { src: `${origin}/fonts/Newsreader-Regular.ttf` },
      { src: `${origin}/fonts/Newsreader-Italic.ttf`, fontStyle: "italic" },
      { src: `${origin}/fonts/Newsreader-SemiBold.ttf`, fontWeight: 600 },
    ],
  });
  Font.register({
    family: SANS,
    fonts: [
      { src: `${origin}/fonts/PlusJakartaSans-Regular.ttf` },
      { src: `${origin}/fonts/PlusJakartaSans-Bold.ttf`, fontWeight: 700 },
    ],
  });
}

/** Emoji and other pictographs have no glyph in the embedded fonts; leaving them in prints stray marks. */
export function printable(text: string) {
  return text
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/ {2,}/g, " ")
    .trim();
}

/** A5 in PDF points: the cover is sized to the page exactly, so its picture can never push the title onto page 2. */
const A5 = { width: 419.53, height: 595.28 };

const s = StyleSheet.create({
  page: {
    paddingTop: 72,
    paddingBottom: 72,
    paddingHorizontal: 72,
    fontFamily: SERIF,
    fontSize: 11.5,
    lineHeight: 1.6,
    color: color.textPrimary,
  },
  folio: {
    position: "absolute",
    bottom: 36,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 9,
    color: color.textTertiary,
    fontFamily: SANS,
  },
  kicker: {
    fontFamily: SANS,
    fontWeight: 700,
    fontSize: 8,
    letterSpacing: 1.6,
    textTransform: "uppercase",
    color: color.textAccent,
  },
  chapterTitle: { fontFamily: SERIF, fontWeight: 600, fontSize: 24, lineHeight: 1.2, marginTop: 8, marginBottom: 24 },
  p: { marginBottom: 10, textAlign: "justify" },
  h: { fontFamily: SANS, fontWeight: 700, fontSize: 12, marginTop: 8, marginBottom: 8 },
  li: { flexDirection: "row", marginBottom: 4 },
  bullet: { width: 14, color: color.bgAccent },
  tip: { backgroundColor: color.tintMint, borderRadius: 6, padding: 12, marginBottom: 12 },
  tipTitle: { fontFamily: SANS, fontWeight: 700, fontSize: 9.5, color: color.textSuccess, marginBottom: 4 },
  tipText: { fontFamily: SANS, fontSize: 10, lineHeight: 1.5 },
  quote: {
    fontFamily: SERIF,
    fontStyle: "italic",
    fontSize: 15,
    textAlign: "center",
    marginVertical: 12,
    paddingVertical: 10,
    borderTop: `0.5pt solid ${color.borderStrong}`,
    borderBottom: `0.5pt solid ${color.borderStrong}`,
  },
  author: {
    backgroundColor: color.tintPeach,
    borderRadius: 6,
    padding: 14,
    marginBottom: 12,
    borderLeft: `2pt solid ${color.bgAccent}`,
  },
  authorLabel: { fontFamily: SANS, fontWeight: 700, fontSize: 8, letterSpacing: 1.4, color: color.textAccent, marginBottom: 6 },
  authorText: { fontFamily: SERIF, fontStyle: "italic", fontSize: 12 },
  image: { width: "100%", height: 170, objectFit: "cover", borderRadius: 6, marginBottom: 12 },
  chapterHero: { width: "100%", height: 200, objectFit: "cover", borderRadius: 6, marginBottom: 18 },
  chapterVignette: { width: 64, height: 64, objectFit: "cover", borderRadius: 32, marginBottom: 14, alignSelf: "center" },
});

function PdfBlock({ block, origin }: { block: Block; origin: string }) {
  switch (block.type) {
    case "p":
      return <Text style={s.p}>{printable(block.text)}</Text>;
    case "h":
      return (
        <Text style={s.h} minPresenceAhead={40}>
          {printable(block.text)}
        </Text>
      );
    case "list":
      return (
        <View style={{ marginBottom: 10 }}>
          {block.items.map((item, i) => (
            <View key={i} style={s.li} wrap={false}>
              <Text style={s.bullet}>•</Text>
              <Text style={{ flex: 1 }}>{printable(item)}</Text>
            </View>
          ))}
        </View>
      );
    case "tip":
      return (
        <View style={s.tip} wrap={false}>
          <Text style={s.tipTitle}>{printable(block.title)}</Text>
          <Text style={s.tipText}>{printable(block.text)}</Text>
        </View>
      );
    case "quote":
      return <Text style={s.quote}>{printable(block.text)}</Text>;
    case "author":
      // The author's own story may be long: it flows across pages instead of being cut at the bottom.
      return (
        <View style={s.author}>
          <Text style={s.authorLabel} minPresenceAhead={60}>
            FROM THE AUTHOR
          </Text>
          <Text style={s.authorText}>{printable(block.text)}</Text>
        </View>
      );
    case "image":
      return <Image style={s.image} src={block.src.startsWith("data:") ? block.src : origin + block.src} />;
  }
}

function CoverPage({ book, origin }: { book: SharedBook; origin: string }) {
  const p = MOODS[book.mood].palette;
  const art = book.layout === "art" ? book.coverArt : undefined;
  const layout = book.layout;
  const tone = art ? (ART_TONE[art] ?? "light") : null;
  const ink = art ? (tone === "dark" ? coverArt.inkDark : coverArt.inkLight) : layout === "orbit" ? p.ink : p.paper;
  const bg = art ? coverArt.backdrop : layout === "type" ? p.c : layout === "bands" ? p.bg : p.paper;
  const title = printable(book.title);
  return (
    <Page size="A5" style={{ backgroundColor: bg, padding: 0 }}>
      {art && (
        <>
          <Image
            src={origin + art}
            // 2pt shorter than the page: an image exactly page-high counts as "too big" after rounding and breaks the page.
            style={{ position: "absolute", top: 0, left: 0, width: A5.width, height: A5.height - 2, objectFit: "cover" }}
          />
          {/* The same top fade as the cover on screen, as a transparent PNG (PDFs have no CSS gradients). */}
          <Image
            src={`${origin}/images/pdf-shade-${tone === "dark" ? "light" : "dark"}.png`}
            style={{ position: "absolute", top: 0, left: 0, width: A5.width, height: A5.height - 2 }}
          />
        </>
      )}
      {layout === "orbit" && (
        <>
          <View
            style={{
              position: "absolute",
              width: 300,
              height: 300,
              borderRadius: 150,
              backgroundColor: p.a,
              right: -70,
              bottom: -20,
            }}
          />
          <View
            style={{
              position: "absolute",
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: p.b,
              left: 40,
              bottom: 40,
            }}
          />
          <View
            style={{ position: "absolute", width: 48, height: 48, borderRadius: 24, backgroundColor: p.c, right: 80, top: 330 }}
          />
        </>
      )}
      {layout === "type" && (
        <Text
          style={{
            position: "absolute",
            right: -20,
            bottom: -60,
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 420,
            color: p.paper,
            opacity: 0.14,
          }}
        >
          {title.charAt(0)}
        </Text>
      )}
      {layout === "bands" && (
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 90 }}>
          {[p.a, p.b, p.c].map((c, i) => (
            <View key={i} style={{ height: 18, backgroundColor: c, marginTop: 8 }} />
          ))}
        </View>
      )}
      <View style={{ position: "absolute", top: 0, left: 0, ...A5, padding: 40, paddingTop: 48 }}>
        <Text
          style={{ fontFamily: SANS, fontWeight: 700, fontSize: 8, letterSpacing: 2, textTransform: "uppercase", color: ink }}
        >
          {printable(book.kicker)}
        </Text>
        <Text
          style={{
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: title.length > 40 ? 26 : title.length > 24 ? 32 : 40,
            lineHeight: 1.02,
            marginTop: 10,
            color: ink,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            position: "absolute",
            bottom: 40,
            left: 40,
            right: 40,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 8,
            letterSpacing: 1.8,
            textTransform: "uppercase",
            color: ink,
          }}
        >
          {printable(book.author) || "Made with Bindery"}
        </Text>
      </View>
    </Page>
  );
}

export function BookPdf({ book, origin }: { book: SharedBook; origin: string }) {
  const author = printable(book.author);
  return (
    <Document title={printable(book.title)} author={author || undefined} creator="Bindery" producer="Bindery">
      <CoverPage book={book} origin={origin} />
      <Page size="A5" style={[s.page, { justifyContent: "center", alignItems: "center", textAlign: "center" }]}>
        <Text style={s.kicker}>{printable(book.kicker)}</Text>
        <Text style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 28, marginTop: 12, lineHeight: 1.15 }}>
          {printable(book.title)}
        </Text>
        {book.subtitle ? (
          <Text style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 13, marginTop: 8, color: color.textSecondary }}>
            {printable(book.subtitle)}
          </Text>
        ) : null}
        {author ? (
          <Text style={{ fontFamily: SANS, fontSize: 10, marginTop: 28, letterSpacing: 1.2 }}>{author.toUpperCase()}</Text>
        ) : null}
        {book.signature ? <Image src={book.signature} style={{ width: 120, marginTop: 12 }} /> : null}
      </Page>
      <Page size="A5" style={s.page}>
        <Text style={s.kicker}>Contents</Text>
        <View style={{ marginTop: 16 }}>
          {book.chapters.map((c, i) => (
            <Text key={i} style={{ marginBottom: 6 }}>
              {i + 1}. {printable(c.title)}
            </Text>
          ))}
        </View>
      </Page>
      {book.chapters.map((c, i) => (
        <Page key={i} size="A5" style={s.page}>
          {book.style === "rich" && c.image ? <Image style={s.chapterHero} src={origin + c.image} /> : null}
          {book.style === "classic" && c.image ? <Image style={s.chapterVignette} src={origin + c.image} /> : null}
          <Text style={s.kicker}>Chapter {i + 1}</Text>
          <Text style={s.chapterTitle}>{printable(c.title)}</Text>
          {c.blocks
            .filter((b) => shows(b, book.style))
            .map((b, j) => (
              <PdfBlock key={j} block={b} origin={origin} />
            ))}
          <Text style={s.folio} render={({ pageNumber }) => `${pageNumber}`} fixed />
        </Page>
      ))}
      {(author || book.photo) && (
        <Page size="A5" style={[s.page, { alignItems: "center", textAlign: "center", paddingTop: 120 }]}>
          {book.photo ? <Image src={book.photo} style={{ width: 90, height: 90, borderRadius: 45, marginBottom: 18 }} /> : null}
          <Text style={s.kicker}>About the author</Text>
          <Text style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 18, marginTop: 8 }}>{author || "The author"}</Text>
          <Text style={{ marginTop: 12, color: color.textSecondary, fontSize: 10.5 }}>
            This book was written with Bindery, using the author&apos;s own ideas and words.
          </Text>
        </Page>
      )}
    </Document>
  );
}

export async function renderPdf(book: SharedBook, origin: string): Promise<Blob> {
  registerFonts(origin);
  return pdf(<BookPdf book={book} origin={origin} />).toBlob();
}
