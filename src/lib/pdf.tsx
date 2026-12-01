/**
 * PDF built in the browser — no server. Loaded only when the user clicks "Download PDF".
 * Uses the PDF standard fonts (Times / Helvetica) so nothing extra is downloaded.
 */
import { Document, Font, Image, Page, pdf, StyleSheet, Text, View } from "@react-pdf/renderer";
import { shows } from "@/components/book/chapter-view";
import { ART_TONE, MOODS } from "@/content/catalog";
import type { SharedBook } from "./share";
import type { Block } from "./types";

// No automatic hyphenation: "Gar-den" on a cover looks broken.
Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: {
    paddingTop: 72,
    paddingBottom: 72,
    paddingHorizontal: 72,
    fontFamily: "Times-Roman",
    fontSize: 11.5,
    lineHeight: 1.6,
    color: "#141413",
  },
  folio: {
    position: "absolute",
    bottom: 36,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 9,
    color: "#73736d",
    fontFamily: "Helvetica",
  },
  kicker: { fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 1.6, textTransform: "uppercase", color: "#b8410f" },
  chapterTitle: { fontFamily: "Times-Bold", fontSize: 24, lineHeight: 1.2, marginTop: 8, marginBottom: 24 },
  p: { marginBottom: 10, textAlign: "justify" },
  h: { fontFamily: "Helvetica-Bold", fontSize: 12, marginTop: 8, marginBottom: 8 },
  li: { flexDirection: "row", marginBottom: 4 },
  bullet: { width: 14, color: "#ff6b35" },
  tip: { backgroundColor: "#e3f5ec", borderRadius: 6, padding: 12, marginBottom: 12 },
  tipTitle: { fontFamily: "Helvetica-Bold", fontSize: 9.5, color: "#1a7a43", marginBottom: 4 },
  tipText: { fontFamily: "Helvetica", fontSize: 10, lineHeight: 1.5 },
  quote: {
    fontFamily: "Times-Italic",
    fontSize: 15,
    textAlign: "center",
    marginVertical: 12,
    paddingVertical: 10,
    borderTop: "0.5pt solid #c9d6e6",
    borderBottom: "0.5pt solid #c9d6e6",
  },
  author: { backgroundColor: "#fdede3", borderRadius: 6, padding: 14, marginBottom: 12, borderLeft: "2pt solid #ff6b35" },
  authorLabel: { fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 1.4, color: "#b8410f", marginBottom: 6 },
  authorText: { fontFamily: "Times-Italic", fontSize: 12 },
  image: { width: "100%", height: 170, objectFit: "cover", borderRadius: 6, marginBottom: 12 },
  chapterHero: { width: "100%", height: 200, objectFit: "cover", borderRadius: 6, marginBottom: 18 },
  chapterVignette: { width: 64, height: 64, objectFit: "cover", borderRadius: 32, marginBottom: 14, alignSelf: "center" },
});

function PdfBlock({ block, origin }: { block: Block; origin: string }) {
  switch (block.type) {
    case "p":
      return <Text style={s.p}>{block.text}</Text>;
    case "h":
      return <Text style={s.h}>{block.text}</Text>;
    case "list":
      return (
        <View style={{ marginBottom: 10 }}>
          {block.items.map((item, i) => (
            <View key={i} style={s.li}>
              <Text style={s.bullet}>•</Text>
              <Text style={{ flex: 1 }}>{item}</Text>
            </View>
          ))}
        </View>
      );
    case "tip":
      return (
        <View style={s.tip} wrap={false}>
          <Text style={s.tipTitle}>{block.title}</Text>
          <Text style={s.tipText}>{block.text}</Text>
        </View>
      );
    case "quote":
      return <Text style={s.quote}>{block.text}</Text>;
    case "author":
      return (
        <View style={s.author} wrap={false}>
          <Text style={s.authorLabel}>FROM THE AUTHOR</Text>
          <Text style={s.authorText}>{block.text}</Text>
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
  const ink = art ? (ART_TONE[art] === "dark" ? "#2a1a12" : "#fbf7f0") : layout === "orbit" ? p.ink : p.paper;
  const bg = art ? "#000" : layout === "type" ? p.c : layout === "bands" ? p.bg : p.paper;
  return (
    <Page size="A5" style={{ backgroundColor: bg, padding: 0 }}>
      {art && (
        <Image
          src={origin + art}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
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
            fontFamily: "Times-Bold",
            fontSize: 420,
            color: p.paper,
            opacity: 0.14,
          }}
        >
          {book.title.charAt(0)}
        </Text>
      )}
      {layout === "bands" && (
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 90 }}>
          {[p.a, p.b, p.c].map((c, i) => (
            <View key={i} style={{ height: 18, backgroundColor: c, marginTop: 8 }} />
          ))}
        </View>
      )}
      <View style={{ padding: 40, paddingTop: 48, flexGrow: 1 }}>
        <Text style={{ fontFamily: "Helvetica-Bold", fontSize: 8, letterSpacing: 2, textTransform: "uppercase", color: ink }}>
          {book.kicker}
        </Text>
        <Text
          style={{
            fontFamily: "Times-Bold",
            fontSize: book.title.length > 24 ? 30 : 40,
            lineHeight: 1,
            marginTop: 10,
            color: ink,
          }}
        >
          {book.title}
        </Text>
        <Text
          style={{
            position: "absolute",
            bottom: 40,
            left: 40,
            fontFamily: "Helvetica-Bold",
            fontSize: 8,
            letterSpacing: 1.8,
            textTransform: "uppercase",
            color: ink,
          }}
        >
          {book.author || "Made with Bindery"}
        </Text>
      </View>
    </Page>
  );
}

export function BookPdf({ book, origin }: { book: SharedBook; origin: string }) {
  return (
    <Document title={book.title} author={book.author || undefined} creator="Bindery" producer="Bindery">
      <CoverPage book={book} origin={origin} />
      <Page size="A5" style={[s.page, { justifyContent: "center", alignItems: "center", textAlign: "center" }]}>
        <Text style={s.kicker}>{book.kicker}</Text>
        <Text style={{ fontFamily: "Times-Bold", fontSize: 28, marginTop: 12, lineHeight: 1.15 }}>{book.title}</Text>
        {book.subtitle ? (
          <Text style={{ fontFamily: "Times-Italic", fontSize: 13, marginTop: 8, color: "#5a5a55" }}>{book.subtitle}</Text>
        ) : null}
        {book.author ? (
          <Text style={{ fontFamily: "Helvetica", fontSize: 10, marginTop: 28, letterSpacing: 1.2 }}>
            {book.author.toUpperCase()}
          </Text>
        ) : null}
        {book.signature ? <Image src={book.signature} style={{ width: 120, marginTop: 12 }} /> : null}
      </Page>
      <Page size="A5" style={s.page}>
        <Text style={s.kicker}>Contents</Text>
        <View style={{ marginTop: 16 }}>
          {book.chapters.map((c, i) => (
            <Text key={i} style={{ marginBottom: 6 }}>
              {i + 1}. {c.title}
            </Text>
          ))}
        </View>
      </Page>
      {book.chapters.map((c, i) => (
        <Page key={i} size="A5" style={s.page}>
          {book.style === "rich" && c.image ? <Image style={s.chapterHero} src={origin + c.image} /> : null}
          {book.style === "classic" && c.image ? <Image style={s.chapterVignette} src={origin + c.image} /> : null}
          <Text style={s.kicker}>Chapter {i + 1}</Text>
          <Text style={s.chapterTitle}>{c.title}</Text>
          {c.blocks
            .filter((b) => shows(b, book.style))
            .map((b, j) => (
              <PdfBlock key={j} block={b} origin={origin} />
            ))}
          <Text style={s.folio} render={({ pageNumber }) => `${pageNumber}`} fixed />
        </Page>
      ))}
      {(book.author || book.photo) && (
        <Page size="A5" style={[s.page, { alignItems: "center", textAlign: "center", paddingTop: 120 }]}>
          {book.photo ? <Image src={book.photo} style={{ width: 90, height: 90, borderRadius: 45, marginBottom: 18 }} /> : null}
          <Text style={s.kicker}>About the author</Text>
          <Text style={{ fontFamily: "Times-Bold", fontSize: 18, marginTop: 8 }}>{book.author || "The author"}</Text>
          <Text style={{ marginTop: 12, color: "#5a5a55", fontSize: 10.5 }}>
            This book was written with Bindery, using the author&apos;s own ideas and words.
          </Text>
        </Page>
      )}
    </Document>
  );
}

export async function renderPdf(book: SharedBook, origin: string): Promise<Blob> {
  return pdf(<BookPdf book={book} origin={origin} />).toBlob();
}
