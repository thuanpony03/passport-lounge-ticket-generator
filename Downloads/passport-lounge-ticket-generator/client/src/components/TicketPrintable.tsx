import { AirlineLogo } from "@/components/AirlineLogo";
import { TicketData } from "@/lib/types";
import { formatDate } from "@/lib/utils";

// Convert SVG markup to a base64 data URL so html2canvas sees an <img>
// instead of an inline <svg>. Inline SVGs inherit oklch() color values from
// Tailwind v4 CSS variables, which html2canvas cannot parse.
function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

const ICON_PIN = svgToDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5C4033" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
);
const ICON_PHONE = svgToDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5C4033" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.18 11.81 19.79 19.79 0 0 1 1.1 3.2 2 2 0 0 1 3.08 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/></svg>`
);
const ICON_GLOBE = svgToDataUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5C4033" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
);

interface TicketPrintableProps {
  data: TicketData;
  logoUrl: string;
}

export default function TicketPrintable({ data, logoUrl }: TicketPrintableProps) {
  return (
    // Outer shell: exact A4 height so flex math works for footer positioning
    <div
      style={{
        width: "210mm",
        height: "297mm",
        fontFamily: "'Open Sans', sans-serif",
        backgroundColor: "#FFFFFF",
        color: "#2C2C2C",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <div
        style={{
          position: "relative",
          height: "110px",
          background: "linear-gradient(to right, #5C4033, #6B5344)",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Wave: white half-ellipse anchored at bottom:0 so it NEVER extends
            below the header boundary. overflow:hidden only clips the two
            horizontal sides — which html2canvas handles correctly.
            borderRadius "50% 50% 0 0" makes the top edge a smooth arc
            spanning the full width (the two radii sum to 100% = full width). */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "-15%",
            width: "130%",
            height: 32,
            backgroundColor: "#FFFFFF",
            borderRadius: "50% 50% 0 0",
          }}
        />

        {/* E-ticket title */}
        <div style={{ position: "absolute", top: "16px", left: "20px", color: "white" }}>
          <h1 style={{ margin: 0, fontSize: "28px", fontWeight: "bold", fontFamily: "'Poppins', sans-serif", lineHeight: 1.1 }}>
            E-ticket
          </h1>
          <p style={{ margin: "4px 0 0 0", fontSize: "12px", fontWeight: 300, opacity: 0.9 }}>
            Departure Flight
          </p>
        </div>

        {/* Logo in white chip — no CSS filter needed */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "16px",
            backgroundColor: "white",
            borderRadius: "6px",
            padding: "4px 10px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <img
            src={logoUrl}
            alt="Passport Lounge"
            style={{ height: "44px", width: "auto", objectFit: "contain", display: "block" }}
          />
        </div>
      </div>

      {/* ── Body: flex:1 so it fills remaining A4 height ────────── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "6px 10mm 8mm",
        }}
      >
        {/* Main ticket content — no flex-grow so marginTop:auto on the
            bottom section can actually push it to the bottom of the body */}
        <div>

          {/* Flight Overview */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "16px",
              paddingBottom: "16px",
              borderBottom: "2px solid #E0E0E0",
              marginBottom: "16px",
            }}
          >
            {/* Date */}
            <div>
              <p style={{ margin: "0 0 4px 0", fontSize: "10px", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>
                Date
              </p>
              <p style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: "#5C4033" }}>
                {formatDate(data.departureDate)}
              </p>
            </div>

            {/* Airline — no overflow:hidden so the logo never gets clipped */}
            <div>
              {data.airlineLogoUrl && (
                <div style={{ marginBottom: "6px" }}>
                  <AirlineLogo
                    src={data.airlineLogoUrl}
                    alt={data.airline}
                    height={44}
                    maxWidth={160}
                  />
                </div>
              )}
              <p style={{ margin: "0 0 4px 0", fontSize: "10px", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>
                Airline
              </p>
              <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#5C4033" }}>
                {data.airline}
              </p>
              <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#666" }}>
                {data.flightNumber}
              </p>
              {data.aircraftClass && (
                <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#999" }}>
                  {data.aircraftClass}
                </p>
              )}
            </div>

            {/* Booking */}
            <div>
              <p style={{ margin: "0 0 4px 0", fontSize: "10px", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>
                Booking Code
              </p>
              <p style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#5C4033", fontFamily: "monospace" }}>
                {data.bookingCode}
              </p>
              {data.bookingId && (
                <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#666" }}>
                  ID: {data.bookingId}
                </p>
              )}
            </div>
          </div>

          {/* Flight Route */}
          <div style={{ paddingBottom: "16px", marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
              {/* Departure */}
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: "32px", fontWeight: 700, color: "#5C4033", display: "block", lineHeight: 1.1, marginBottom: "6px" }}>
                  {data.departureTime}
                </span>
                <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#2C2C2C" }}>
                  {data.departureAirportCode}
                </p>
                <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#666" }}>
                  {data.departureAirportName}
                </p>
                {data.departureTerminal && (
                  <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#999" }}>
                    {data.departureTerminal}
                  </p>
                )}
              </div>

              {/* Route indicator */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "8px" }}>
                <div style={{ fontSize: "10px", color: "#999", fontWeight: 600, marginBottom: "6px" }}>
                  {data.departureAirportCode} → {data.arrivalAirportCode}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ height: "1px", width: "28px", backgroundColor: "#CCC" }} />
                  <span style={{ fontSize: "18px", color: "#5C4033" }}>✈</span>
                  <div style={{ height: "1px", width: "28px", backgroundColor: "#CCC" }} />
                </div>
              </div>

              {/* Arrival */}
              <div style={{ flex: 1, textAlign: "right" }}>
                <span style={{ fontSize: "32px", fontWeight: 700, color: "#5C4033", display: "block", lineHeight: 1.1, marginBottom: "6px" }}>
                  {data.arrivalTime}
                </span>
                <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#2C2C2C" }}>
                  {data.arrivalAirportCode}
                </p>
                <p style={{ margin: "2px 0 0 0", fontSize: "11px", color: "#666" }}>
                  {data.arrivalAirportName}
                </p>
                {data.arrivalTerminal && (
                  <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#999" }}>
                    {data.arrivalTerminal}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Important info */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "12px",
              paddingTop: "12px",
              paddingBottom: "12px",
              borderTop: "1px solid #E0E0E0",
              borderBottom: "1px solid #E0E0E0",
              marginBottom: "16px",
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <span style={{ fontSize: "14px", marginTop: "1px", flexShrink: 0 }}>✓</span>
              <div>
                <p style={{ margin: 0, fontSize: "11px", fontWeight: 600, color: "#2C2C2C" }}>Present e-ticket and passport</p>
                <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#666" }}>at check-in</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <span style={{ fontSize: "14px", marginTop: "1px", flexShrink: 0 }}>⏱</span>
              <div>
                <p style={{ margin: 0, fontSize: "11px", fontWeight: 600, color: "#2C2C2C" }}>Check-in at least 90 minutes</p>
                <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#666" }}>before departure</p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <span style={{ fontSize: "14px", marginTop: "1px", flexShrink: 0 }}>ℹ</span>
              <div>
                <p style={{ margin: 0, fontSize: "11px", fontWeight: 600, color: "#2C2C2C" }}>All times shown are in</p>
                <p style={{ margin: "2px 0 0 0", fontSize: "10px", color: "#666" }}>local airport time</p>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <div style={{ marginBottom: "16px" }}>
            <h3
              style={{
                margin: "0 0 10px 0",
                fontSize: "11px",
                fontWeight: 700,
                color: "#5C4033",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Passenger Details
            </h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #5C4033" }}>
                  <th style={{ textAlign: "left", padding: "6px 4px", fontWeight: 600, color: "#2C2C2C" }}>No.</th>
                  <th style={{ textAlign: "left", padding: "6px 4px", fontWeight: 600, color: "#2C2C2C" }}>Passenger(s)</th>
                  <th style={{ textAlign: "left", padding: "6px 4px", fontWeight: 600, color: "#2C2C2C" }}>Route</th>
                  <th style={{ textAlign: "left", padding: "6px 4px", fontWeight: 600, color: "#2C2C2C" }}>Flight Facilities</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid #E0E0E0" }}>
                  <td style={{ padding: "6px 4px", color: "#666" }}>1</td>
                  <td style={{ padding: "6px 4px", color: "#2C2C2C" }}>
                    <span style={{ fontWeight: 600 }}>{data.passengerName}</span>
                    {data.passengerType && (
                      <span style={{ color: "#666", marginLeft: "6px" }}>({data.passengerType})</span>
                    )}
                  </td>
                  <td style={{ padding: "6px 4px", color: "#666" }}>
                    {data.departureAirportCode} - {data.arrivalAirportCode}
                  </td>
                  <td style={{ padding: "6px 4px", color: "#666" }}>
                    {data.baggage && <span>{data.baggage}</span>}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Seat / Ticket# */}
          {(data.seatNumber || data.ticketNumber) && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: data.seatNumber && data.ticketNumber ? "1fr 1fr" : "1fr",
                gap: "12px",
                padding: "12px",
                backgroundColor: "#F5F5F5",
                borderRadius: "4px",
              }}
            >
              {data.seatNumber && (
                <div>
                  <p style={{ margin: "0 0 3px 0", fontSize: "10px", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>Seat</p>
                  <p style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#5C4033" }}>{data.seatNumber}</p>
                </div>
              )}
              {data.ticketNumber && (
                <div>
                  <p style={{ margin: "0 0 3px 0", fontSize: "10px", color: "#999", fontWeight: 600, textTransform: "uppercase" }}>Ticket #</p>
                  <p style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#5C4033" }}>{data.ticketNumber}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── Company info + footer — pushed to bottom of A4 ──────── */}
        <div style={{ marginTop: "auto", paddingTop: "10px" }}>
          {/* Company info */}
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              borderRadius: "6px",
              overflow: "hidden",
              border: "1px solid rgba(92,64,51,0.2)",
              marginBottom: "10px",
            }}
          >
            <div style={{ width: "5px", backgroundColor: "#5C4033", flexShrink: 0 }} />
            <div style={{ flex: 1, padding: "8px 14px" }}>
              <p style={{ margin: "0 0 2px 0", fontSize: "12px", fontWeight: 700, color: "#5C4033", letterSpacing: "0.5px" }}>
                PASSPORT LOUNGE
              </p>
              <p style={{ margin: "0 0 6px 0", fontSize: "9px", color: "#aaa" }}>
                Premium Travel Solutions &amp; Visa Services
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <span style={{ fontSize: "9.5px", color: "#555", display: "flex", alignItems: "center", gap: "4px" }}>
                  <img src={ICON_PIN} width="10" height="10" alt="" style={{ display: "inline-block" }} />
                  192 Trần Quang Khải, TP HCM, Vietnam
                </span>
                <span style={{ fontSize: "9.5px", color: "#555", display: "flex", alignItems: "center", gap: "4px" }}>
                  <img src={ICON_PHONE} width="10" height="10" alt="" style={{ display: "inline-block" }} />
                  0906 656 361
                </span>
                <span style={{ fontSize: "9.5px", color: "#555", display: "flex", alignItems: "center", gap: "4px" }}>
                  <img src={ICON_GLOBE} width="10" height="10" alt="" style={{ display: "inline-block" }} />
                  passport.cafe
                </span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ paddingTop: "10px", borderTop: "1px solid #E0E0E0", textAlign: "center" }}>
            <p style={{ margin: "0 0 4px 0", fontSize: "10px", color: "#666" }}>
              This is an electronic ticket issued by Passport Lounge
            </p>
            <p style={{ margin: "0 0 3px 0", fontSize: "9px", color: "#999" }}>
              Please present this ticket and a valid passport at check-in
            </p>
            <p style={{ margin: 0, fontSize: "8px", color: "#999" }}>
              Trusted Travel Partner | 10+ Years Experience | 5000+ Happy Customers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
