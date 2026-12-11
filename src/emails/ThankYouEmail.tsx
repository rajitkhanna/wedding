import {
  Body,
  Button,
  Column,
  Container,
  Font,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import * as React from "react";
import { SHARED_ALBUM_URL } from "@/lib/album";

type Props = {
  albumUrl?: string;
  /** Photo above the title — usually the two of you, faces clearly visible. */
  heroUrl?: string;
  /**
   * Footer photos. Two or more render as an edge-to-edge row of squares;
   * a single photo renders as a full-width banner via `footerWideUrl`.
   */
  footerUrls?: string[];
  /** Full-width footer banner, used when there is only one footer photo. */
  footerWideUrl?: string;
};

const gold = "#dc8880";
const dark = "#0A3323";
const bg = "#dce8d2";
const surface = "#fdf4e8";
const textMuted = "#105666";
const borderGold = "#7aaa90";

const bodyStyle: React.CSSProperties = {
  color: textMuted,
  fontSize: "15px",
  lineHeight: "1.75",
  margin: "0 0 20px",
  fontFamily: "'Jost', Helvetica, Arial, sans-serif",
};

export function ThankYouEmail({
  albumUrl,
  heroUrl,
  footerUrls = [],
  footerWideUrl,
}: Props) {
  const album = albumUrl ?? SHARED_ALBUM_URL;
  const tiles = footerUrls.slice(0, 3);
  const useGrid = tiles.length >= 2;

  return (
    <Html>
      <Head>
        <Font
          fontFamily="Cormorant Garamond"
          fallbackFontFamily="Georgia"
          webFont={{
            url: "https://fonts.gstatic.com/s/cormorantgaramond/v22/co3YmX5slCNuHLi8bLeY9MK7whWMhyjYqXtK.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
        <Font
          fontFamily="Jost"
          fallbackFontFamily="Helvetica"
          webFont={{
            url: "https://fonts.gstatic.com/s/jost/v18/92zPtBhPNqw79Ij1E865zBUv7myRJQ.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Thank you all for attending the wedding two weeks ago.</Preview>
      <Body
        style={{
          backgroundColor: bg,
          margin: 0,
          padding: "32px 0",
          fontFamily: "'Jost', Helvetica, Arial, sans-serif",
        }}
      >
        <Container style={{ maxWidth: "600px", margin: "0 auto" }}>
          {heroUrl ? (
            <Link href={album} style={{ display: "block" }}>
              <Img
                src={heroUrl}
                alt="Meghana and Rajit"
                width="600"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </Link>
          ) : null}

          <Section
            style={{
              backgroundColor: dark,
              padding: heroUrl ? "32px 48px 30px" : "44px 48px 36px",
              textAlign: "center",
            }}
          >
            <Text
              style={{
                color: gold,
                fontSize: "10px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                margin: "0 0 12px",
                fontFamily: "'Jost', Helvetica, Arial, sans-serif",
              }}
            >
              Meghana &amp; Rajit
            </Text>
            <Heading
              style={{
                color: gold,
                fontSize: "38px",
                fontWeight: 400,
                margin: 0,
                letterSpacing: "0.06em",
                lineHeight: "1.1",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Thank you
            </Heading>
          </Section>

          <Section
            style={{ backgroundColor: surface, padding: "40px 48px 36px" }}
          >
            <Heading
              style={{
                color: dark,
                fontSize: "19px",
                fontWeight: 400,
                margin: "0 0 14px",
                lineHeight: "1.3",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Dear friends and family,
            </Heading>
            <Text style={bodyStyle}>
              Thank you all for attending our wedding two weeks ago! It was a
              blessing for us to celebrate with all of you.
            </Text>
            <Text style={bodyStyle}>
              We can&apos;t stop watching photos and videos from the wedding
              weekend. If you&apos;re like us, you can find more photos and
              videos{" "}
              <Link
                href={album}
                style={{
                  color: textMuted,
                  textDecoration: "underline",
                }}
              >
                here
              </Link>
              .
            </Text>

            <Section style={{ textAlign: "center", margin: "0 0 28px" }}>
              <Button
                href={album}
                style={{
                  backgroundColor: dark,
                  color: surface,
                  fontSize: "11px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  padding: "14px 28px",
                  borderRadius: "4px",
                  textDecoration: "none",
                  fontFamily: "'Jost', Helvetica, Arial, sans-serif",
                }}
              >
                Open shared album
              </Button>
            </Section>

            <Section
              style={{
                backgroundColor: bg,
                borderRadius: "6px",
                padding: "18px 24px",
                border: `1px solid ${borderGold}`,
                marginBottom: "28px",
              }}
            >
              <Text
                style={{
                  color: dark,
                  fontSize: "10px",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  margin: "0 0 8px",
                  fontFamily: "'Jost', Helvetica, Arial, sans-serif",
                }}
              >
                Shared album
              </Text>
              <Link
                href={album}
                style={{
                  color: textMuted,
                  fontSize: "14px",
                  textDecoration: "underline",
                  wordBreak: "break-all",
                  fontFamily: "'Jost', Helvetica, Arial, sans-serif",
                }}
              >
                {album}
              </Link>
            </Section>

            <Text style={bodyStyle}>
              We&apos;d appreciate if you can add any photos and videos you took
              to this shared album!
            </Text>

            <Text style={{ ...bodyStyle, margin: 0 }}>
              With love,
              <br />
              Meghana and Rajit
            </Text>
          </Section>

          {useGrid ? (
            <Section style={{ backgroundColor: dark }} align="center">
              <Row>
                {tiles.map((url) => (
                  <Column key={url}>
                    <Link href={album} style={{ display: "block" }}>
                      <Img
                        src={url}
                        alt="Meghana and Rajit"
                        width={Math.floor(600 / tiles.length)}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "auto",
                        }}
                      />
                    </Link>
                  </Column>
                ))}
              </Row>
            </Section>
          ) : footerWideUrl ? (
            <Link href={album} style={{ display: "block" }}>
              <Img
                src={footerWideUrl}
                alt="Meghana and Rajit"
                width="600"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </Link>
          ) : null}

          <Section
            style={{
              backgroundColor: dark,
              padding: "26px 48px 30px",
              textAlign: "center",
            }}
          >
            <Text
              style={{
                color: gold,
                fontSize: "10px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                margin: 0,
                fontFamily: "'Jost', Helvetica, Arial, sans-serif",
              }}
            >
              Meghana &amp; Rajit
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
