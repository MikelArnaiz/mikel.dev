import { ImageResponse } from "next/og";

export const socialCardSize = { width: 1200, height: 630 };

export function socialCard(title: string, description: string) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#FCFCFD",
        color: "#181C1C",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "center",
          padding: "64px 72px",
        }}
      >
        <div style={{ color: "#005C55", fontSize: 34 }}>Mikel Arnaiz</div>
        <div style={{ fontSize: 68, marginTop: 16, fontWeight: 700 }}>
          {title}
        </div>
        <div
          style={{
            color: "#3E4947",
            fontSize: 34,
            marginTop: 24,
            maxWidth: 950,
          }}
        >
          {description}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 118,
          padding: "0 72px",
          backgroundColor: "#101414",
          color: "#E0E3E1",
        }}
      >
        <div style={{ color: "#80D5CB", fontSize: 36 }}>mikel.dev</div>
        <div style={{ fontSize: 26 }}>Spain · Remote</div>
      </div>
    </div>,
    socialCardSize,
  );
}
