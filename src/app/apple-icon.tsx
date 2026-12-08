import { ImageResponse } from "next/og";
import { invite } from "@/config/invite";
import { THEME_PRESETS } from "@/config/themes";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: `linear-gradient(135deg, ${theme.bg}, ${theme.bg2})`,
          borderRadius: "36px",
          border: `5px solid ${theme.gold}`,
          color: theme.goldDark,
          fontSize: 54,
          fontStyle: "italic",
          fontFamily: "Georgia, serif",
        }}
      >
        {invite.couple.monogram}
      </div>
    ),
    { ...size }
  );
}
