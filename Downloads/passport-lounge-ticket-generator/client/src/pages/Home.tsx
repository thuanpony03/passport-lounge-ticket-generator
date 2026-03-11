import { useState, useRef } from "react";
import TicketForm from "@/components/TicketForm";
import TicketPreview from "@/components/TicketPreview";
import TicketPrintable from "@/components/TicketPrintable";
import { TicketData, defaultTicketData } from "@/lib/types";
import { Button } from "@/components/ui/button";
import html2pdf from "html2pdf.js";

const LOGO_URL = "/logo.png";

/**
 * Design Philosophy: Modern Professional
 * - Two-column layout: form on left, preview on right
 * - Warm brown (#5C4033) and gold (#D4AF37) color scheme
 * - Real-time preview updates
 * - Professional typography with Poppins headers and Open Sans body
 */

export default function Home() {
  const [ticketData, setTicketData] = useState<TicketData>(defaultTicketData);
  const [isExporting, setIsExporting] = useState(false);
  const printableRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      if (!printableRef.current) return;

      // Wait for every <img> inside the printable to finish loading.
      // AirlineLogo fetches SVGs asynchronously; if we export before the
      // fetch resolves, the placeholder empty div is captured instead.
      const imgs = Array.from(printableRef.current.querySelectorAll("img"));
      await Promise.all(
        imgs
          .filter((img) => !img.complete)
          .map(
            (img) =>
              new Promise<void>((resolve) => {
                img.onload = () => resolve();
                img.onerror = () => resolve();
              })
          )
      );

      const options = {
          margin: 0,
          filename: `passport-lounge-ticket-${ticketData.bookingCode || "ticket"}.pdf`,
          image: { type: "jpeg" as const, quality: 0.98 },
          html2canvas: {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            onclone: (clonedDoc: Document) => {
              // Replace oklch() in <style> tags (Tailwind v4 uses oklch).
              clonedDoc.querySelectorAll("style").forEach((el) => {
                el.textContent = (el.textContent ?? "").replace(
                  /oklch\([^)]*\)/g,
                  "#888888"
                );
              });
              // Remove external stylesheets so html2canvas doesn't load them.
              clonedDoc
                .querySelectorAll('link[rel="stylesheet"]')
                .forEach((el) => el.remove());
              // Force an explicit color on every inline SVG so html2canvas never
              // inherits oklch() from the CSS cascade via computed style.
              clonedDoc.querySelectorAll("svg").forEach((el) => {
                (el as SVGElement).style.color = "#000000";
              });
            },
          },
          jsPDF: { orientation: "portrait" as const, unit: "mm" as const, format: "a4" as const },
          pagebreak: { mode: ["avoid-all"] },
        };

        await (html2pdf() as any).set(options).from(printableRef.current).save();
    } catch (error) {
      console.error("Error exporting PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100" style={{ position: "relative" }}>
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="Passport Lounge"
                className="h-12 w-auto"
              />
              <div>
                <h1 className="text-2xl font-bold text-primary font-poppins">
                  Passport Lounge
                </h1>
                <p className="text-sm text-gray-600">Ticket Generator</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Form */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary mb-6 font-poppins">
                Ticket Information
              </h2>
              <TicketForm
                data={ticketData}
                onChange={setTicketData}
                onExport={handleExport}
              />
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h2 className="text-xl font-bold text-primary mb-6 font-poppins">
                Preview
              </h2>
              <div className="bg-white">
                <TicketPreview data={ticketData} logoUrl={LOGO_URL} />
              </div>
              <div className="mt-6 flex gap-3">
                <Button
                  onClick={handleExport}
                  disabled={isExporting || !ticketData.passengerName}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-6"
                >
                  {isExporting ? "Exporting..." : "Download PDF"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Hidden printable for PDF — position:fixed so getBoundingClientRect()
          always returns {top:0, left:0} regardless of page scroll. z-index:-1
          puts it behind the opaque page background so users never see it.
          No scroll correction needed. */}
      <div style={{ position: "fixed", top: 0, left: 0, zIndex: -1, pointerEvents: "none" }}>
        <div ref={printableRef}>
          <TicketPrintable data={ticketData} logoUrl={LOGO_URL} />
        </div>
      </div>
    </div>
  );
}
