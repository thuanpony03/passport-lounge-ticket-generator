import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TicketData } from "@/lib/types";
import { getAirlineLogoUrl } from "@/lib/airlineLogos";

interface TicketFormProps {
  data: TicketData;
  onChange: (data: TicketData) => void;
  onExport: () => void;
}

/**
 * Design Philosophy: Modern Professional
 * - Clean form layout with clear sections
 * - Warm brown (#5C4033) primary color with gold (#D4AF37) accents
 * - Open Sans for body text, Poppins for headers
 * - Real-time preview updates as user types
 * - Airline logo auto-detection and custom upload
 */

export default function TicketForm({ data, onChange, onExport }: TicketFormProps) {
  const [logoPreview, setLogoPreview] = useState<string>(data.airlineLogoUrl);

  const handleChange = (field: keyof TicketData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handleAirlineCodeChange = (code: string) => {
    handleChange("airlineCode", code);
    const logoUrl = getAirlineLogoUrl(code);
    if (logoUrl) {
      handleChange("airlineLogoUrl", logoUrl);
      setLogoPreview(logoUrl);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        handleChange("airlineLogoUrl", dataUrl);
        setLogoPreview(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Passenger Information */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border bg-gradient-to-r from-slate-50 to-white">
          <CardTitle className="text-lg text-primary">Passenger Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="passengerName" className="text-sm font-medium">
                Passenger Name *
              </Label>
              <Input
                id="passengerName"
                placeholder="e.g., Ms. THUY TRANG LAM"
                value={data.passengerName}
                onChange={(e) => handleChange("passengerName", e.target.value)}
                className="border-border focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="passengerType" className="text-sm font-medium">
                Passenger Type
              </Label>
              <Input
                id="passengerType"
                placeholder="e.g., Adult"
                value={data.passengerType}
                onChange={(e) => handleChange("passengerType", e.target.value)}
                className="border-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Flight Information */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border bg-gradient-to-r from-slate-50 to-white">
          <CardTitle className="text-lg text-primary">Flight Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="airline" className="text-sm font-medium">
                Airline Name *
              </Label>
              <Input
                id="airline"
                placeholder="e.g., VietJet Air"
                value={data.airline}
                onChange={(e) => handleChange("airline", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="airlineCode" className="text-sm font-medium">
                Airline Code (for auto logo)
              </Label>
              <Input
                id="airlineCode"
                placeholder="e.g., VJ, VN, BA"
                value={data.airlineCode}
                onChange={(e) => handleAirlineCodeChange(e.target.value.toUpperCase())}
                className="border-border font-mono"
                maxLength={2}
              />
              <p className="text-xs text-gray-500 mt-1">
                Enter airline code to auto-load logo (e.g., VJ for VietJet, VN for Vietnam Airlines)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="flightNumber" className="text-sm font-medium">
                Flight Number *
              </Label>
              <Input
                id="flightNumber"
                placeholder="e.g., VJ-828"
                value={data.flightNumber}
                onChange={(e) => handleChange("flightNumber", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="airlineLogo" className="text-sm font-medium">
                Upload Custom Logo
              </Label>
              <Input
                id="airlineLogo"
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="border-border"
              />
            </div>
          </div>

          {logoPreview && (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded border border-border">
              <span className="text-sm text-gray-600 font-medium">Logo preview:</span>
              <img
                src={logoPreview}
                alt="Airline logo"
                className="h-10 w-auto object-contain"
                onError={() => setLogoPreview("")}
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="aircraftClass" className="text-sm font-medium">
                Aircraft Class
              </Label>
              <Input
                id="aircraftClass"
                placeholder="e.g., Subclass Y (Economy)"
                value={data.aircraftClass}
                onChange={(e) => handleChange("aircraftClass", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bookingCode" className="text-sm font-medium">
                Booking Code *
              </Label>
              <Input
                id="bookingCode"
                placeholder="e.g., FBWD2T"
                value={data.bookingCode}
                onChange={(e) => handleChange("bookingCode", e.target.value)}
                className="border-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Departure Information */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border bg-gradient-to-r from-slate-50 to-white">
          <CardTitle className="text-lg text-primary">Departure</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departureAirportCode" className="text-sm font-medium">
                Airport Code *
              </Label>
              <Input
                id="departureAirportCode"
                placeholder="e.g., SGN"
                value={data.departureAirportCode}
                onChange={(e) => handleChange("departureAirportCode", e.target.value.toUpperCase())}
                className="border-border font-mono"
                maxLength={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="departureAirportName" className="text-sm font-medium">
                Airport Name *
              </Label>
              <Input
                id="departureAirportName"
                placeholder="e.g., Ho Chi Minh City"
                value={data.departureAirportName}
                onChange={(e) => handleChange("departureAirportName", e.target.value)}
                className="border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departureTerminal" className="text-sm font-medium">
                Terminal
              </Label>
              <Input
                id="departureTerminal"
                placeholder="e.g., Terminal 2"
                value={data.departureTerminal}
                onChange={(e) => handleChange("departureTerminal", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="departureTime" className="text-sm font-medium">
                Departure Time *
              </Label>
              <Input
                id="departureTime"
                type="time"
                value={data.departureTime}
                onChange={(e) => handleChange("departureTime", e.target.value)}
                className="border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="departureDate" className="text-sm font-medium">
              Departure Date *
            </Label>
            <Input
              id="departureDate"
              type="date"
              value={data.departureDate}
              onChange={(e) => handleChange("departureDate", e.target.value)}
              className="border-border"
            />
          </div>
        </CardContent>
      </Card>

      {/* Arrival Information */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border bg-gradient-to-r from-slate-50 to-white">
          <CardTitle className="text-lg text-primary">Arrival</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="arrivalAirportCode" className="text-sm font-medium">
                Airport Code *
              </Label>
              <Input
                id="arrivalAirportCode"
                placeholder="e.g., KIX"
                value={data.arrivalAirportCode}
                onChange={(e) => handleChange("arrivalAirportCode", e.target.value.toUpperCase())}
                className="border-border font-mono"
                maxLength={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="arrivalAirportName" className="text-sm font-medium">
                Airport Name *
              </Label>
              <Input
                id="arrivalAirportName"
                placeholder="e.g., Osaka"
                value={data.arrivalAirportName}
                onChange={(e) => handleChange("arrivalAirportName", e.target.value)}
                className="border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="arrivalTerminal" className="text-sm font-medium">
                Terminal
              </Label>
              <Input
                id="arrivalTerminal"
                placeholder="e.g., Terminal 1"
                value={data.arrivalTerminal}
                onChange={(e) => handleChange("arrivalTerminal", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="arrivalTime" className="text-sm font-medium">
                Arrival Time *
              </Label>
              <Input
                id="arrivalTime"
                type="time"
                value={data.arrivalTime}
                onChange={(e) => handleChange("arrivalTime", e.target.value)}
                className="border-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="border-b border-border bg-gradient-to-r from-slate-50 to-white">
          <CardTitle className="text-lg text-primary">Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="baggage" className="text-sm font-medium">
                Baggage Allowance
              </Label>
              <Input
                id="baggage"
                placeholder="e.g., 20 kg"
                value={data.baggage}
                onChange={(e) => handleChange("baggage", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seatNumber" className="text-sm font-medium">
                Seat Number
              </Label>
              <Input
                id="seatNumber"
                placeholder="e.g., 12A"
                value={data.seatNumber}
                onChange={(e) => handleChange("seatNumber", e.target.value)}
                className="border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bookingId" className="text-sm font-medium">
                Booking ID
              </Label>
              <Input
                id="bookingId"
                placeholder="e.g., 594892045"
                value={data.bookingId}
                onChange={(e) => handleChange("bookingId", e.target.value)}
                className="border-border"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ticketNumber" className="text-sm font-medium">
                Ticket Number
              </Label>
              <Input
                id="ticketNumber"
                placeholder="e.g., 001"
                value={data.ticketNumber}
                onChange={(e) => handleChange("ticketNumber", e.target.value)}
                className="border-border"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export Button */}
      <div className="flex gap-3 pt-4">
        <Button
          onClick={onExport}
          className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-base"
          disabled={!data.passengerName || !data.airline || !data.flightNumber}
        >
          Export as PDF
        </Button>
      </div>
    </div>
  );
}
