import { ImageResponse } from "next/og";
import { invite } from "@/config/invite";
import { THEME_PRESETS } from "@/config/themes";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const theme = THEME_PRESETS[invite.theme.preset] ?? THEME_PRESETS["ivory-gold"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: theme.bg,
          borderRadius: "50%",
          border: `3px solid ${theme.gold}`,
          color: theme.goldDark,
          fontSize: 22,
          fontStyle: "italic",
          fontFamily: "Georgia, serif",
          letterSpacing: "1px",
        }}
      >
        {invite.couple.monogram}
      </div>
    ),
    { ...size }
  );
}
