import { ImageResponse } from "next/og";
import { invite } from "@/config/invite";
import { THEME_PRESETS } from "@/config/themes";

export const alt = invite.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const theme = THEME_PRESETS[invite.theme.preset] ?? THEME_PRESETS["ivory-gold"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(145deg, ${theme.bg} 0%, ${theme.bg2} 100%)`,
          padding: "40px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `2px solid ${theme.gold}`,
            padding: "40px",
          }}
        >
          <div
            style={{
              fontSize: 18,
              letterSpacing: "8px",
              color: theme.goldDark,
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            {invite.copy.heroEyebrow}
          </div>

          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: "50%",
              border: `2px solid ${theme.gold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontStyle: "italic",
              color: theme.goldDark,
              marginBottom: 26,
            }}
          >
            {invite.couple.monogram}
          </div>

          <div
            style={{
              fontSize: 54,
              fontStyle: "italic",
              color: theme.ink,
              marginBottom: 8,
            }}
          >
            {invite.couple.groom.fullName}
          </div>

          {invite.couple.bride.show && (
            <>
              <div
                style={{
                  fontSize: 34,
                  fontStyle: "italic",
                  color: theme.gold,
                  marginBottom: 8,
                }}
              >
                &amp;
              </div>
              <div
                style={{
                  fontSize: 54,
                  fontStyle: "italic",
                  color: theme.ink,
                  marginBottom: 24,
                }}
              >
                {invite.couple.bride.fullName}
              </div>
            </>
          )}

          <div
            style={{
              fontSize: 20,
              letterSpacing: "4px",
              color: theme.muted,
              textTransform: "uppercase",
            }}
          >
            {invite.events[0]?.displayDate}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
