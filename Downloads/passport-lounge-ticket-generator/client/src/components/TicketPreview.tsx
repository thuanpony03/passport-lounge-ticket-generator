import { MapPin, Phone, Globe } from "lucide-react";
import { AirlineLogo } from "@/components/AirlineLogo";
import { TicketData } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/utils";

interface TicketPreviewProps {
  data: TicketData;
  logoUrl: string;
}

/**
 * Design Philosophy: Modern Professional
 * - Elegant ticket design inspired by Traveloka/Trip.com
 * - Warm brown (#5C4033) and gold (#D4AF37) color scheme
 * - Professional typography hierarchy
 * - Print-ready layout with proper spacing
 */

export default function TicketPreview({ data, logoUrl }: TicketPreviewProps) {
  return (
    <div className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Ticket Container */}
      <div className="relative bg-white">
        {/* Decorative Header with Curved Design */}
        <div className="relative h-32 bg-gradient-to-r from-primary to-primary/90 overflow-hidden">
          <svg
            className="absolute bottom-0 w-full h-20"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 Q300,80 600,60 T1200,40 L1200,120 L0,120 Z"
              fill="white"
              opacity="1"
            />
          </svg>

          {/* Logo */}
          <div className="absolute top-4 right-6 h-20 w-auto">
            <img
              src={logoUrl}
              alt="Passport Lounge"
              className="h-full object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>

          {/* Title */}
          <div className="absolute top-4 left-6 text-white">
            <h1 className="text-2xl font-bold font-poppins">E-ticket</h1>
            <p className="text-sm font-light">Departure Flight</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 space-y-6">
          {/* Flight Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-gray-200">
            {/* Date */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Date</p>
              <p className="text-lg font-semibold text-primary">{formatDate(data.departureDate)}</p>
            </div>

            {/* Airline */}
            <div>
              {data.airlineLogoUrl && (
                <div className="mb-2">
                  <AirlineLogo
                    src={data.airlineLogoUrl}
                    alt={data.airline}
                    height={52}
                    maxWidth={220}
                  />
                </div>
              )}
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Airline</p>
              <p className="text-sm font-semibold text-primary">{data.airline}</p>
              <p className="text-xs text-gray-600">{data.flightNumber}</p>
              {data.aircraftClass && <p className="text-xs text-gray-500">{data.aircraftClass}</p>}
            </div>

            {/* Booking Info */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Booking Code</p>
              <p className="text-lg font-mono font-bold text-primary">{data.bookingCode}</p>
              {data.bookingId && (
                <p className="text-xs text-gray-600 mt-1">ID: {data.bookingId}</p>
              )}
            </div>
          </div>

          {/* Flight Route Timeline */}
          <div className="py-6">
            <div className="flex items-start gap-6">
              {/* Departure */}
              <div className="flex-1">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-primary">{data.departureTime}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-800">{data.departureAirportCode}</p>
                <p className="text-xs text-gray-600">{data.departureAirportName}</p>
                {data.departureTerminal && (
                  <p className="text-xs text-gray-500 mt-1">{data.departureTerminal}</p>
                )}
              </div>

              {/* Route Indicator */}
              <div className="flex flex-col items-center justify-start pt-2">
                <div className="text-xs text-gray-400 font-semibold mb-2">
                  {data.departureAirportCode} → {data.arrivalAirportCode}
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-px w-8 bg-gray-300"></div>
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <div className="h-px w-8 bg-gray-300"></div>
                </div>
              </div>

              {/* Arrival */}
              <div className="flex-1 text-right">
                <div className="flex items-baseline justify-end gap-3 mb-2">
                  <div className="flex-1 flex items-center justify-end gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-3xl font-bold text-primary">{data.arrivalTime}</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">{data.arrivalAirportCode}</p>
                <p className="text-xs text-gray-600">{data.arrivalAirportName}</p>
                {data.arrivalTerminal && (
                  <p className="text-xs text-gray-500 mt-1">{data.arrivalTerminal}</p>
                )}
              </div>
            </div>
          </div>

          {/* Important Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-6 border-t border-b border-gray-200">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-xs font-semibold text-gray-700">Present e-ticket and passport</p>
                <p className="text-xs text-gray-600">at check-in</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-xs font-semibold text-gray-700">Check-in at least 90 minutes</p>
                <p className="text-xs text-gray-600">before departure</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-xs font-semibold text-gray-700">All times shown are in</p>
                <p className="text-xs text-gray-600">local airport time</p>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <div className="py-6">
            <h3 className="text-sm font-bold text-primary mb-4 uppercase tracking-wide">Passenger Details</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-primary">
                    <th className="text-left py-3 px-2 font-semibold text-gray-700">No.</th>
                    <th className="text-left py-3 px-2 font-semibold text-gray-700">Passenger(s)</th>
                    <th className="text-left py-3 px-2 font-semibold text-gray-700">Route</th>
                    <th className="text-left py-3 px-2 font-semibold text-gray-700">Flight Facilities</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-2 text-gray-700">1</td>
                    <td className="py-3 px-2 text-gray-700">
                      <span className="font-semibold">{data.passengerName}</span>
                      {data.passengerType && <span className="text-gray-600 ml-2">({data.passengerType})</span>}
                    </td>
                    <td className="py-3 px-2 text-gray-700">
                      {data.departureAirportCode} - {data.arrivalAirportCode}
                    </td>
                    <td className="py-3 px-2 text-gray-700">
                      {data.baggage && (
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-0.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-0.16 0.28-0.25 0.61-0.25 0.96 0 1.1 0.9 2 2 2h12v-2H7.42c-0.14 0-0.25-0.11-0.25-0.25l0.03-0.12 0.9-1.63h7.45c0.75 0 1.41-0.41 1.75-1.03l3.58-6.49c0.08-0.14 0.12-0.31 0.12-0.48 0-0.55-0.45-1-1-1H5.21l-0.94-2H1zm16 16c-1.1 0-1.99 0.9-1.99 2s0.89 2 1.99 2 2-0.9 2-2-0.9-2-2-2z" />
                          </svg>
                          <span>{data.baggage}</span>
                        </div>
                      )}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Additional Details */}
          {(data.seatNumber || data.ticketNumber) && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 bg-gray-50 rounded-lg p-4">
              {data.seatNumber && (
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Seat</p>
                  <p className="text-lg font-semibold text-primary">{data.seatNumber}</p>
                </div>
              )}
              {data.ticketNumber && (
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Ticket #</p>
                  <p className="text-lg font-semibold text-primary">{data.ticketNumber}</p>
                </div>
              )}
            </div>
          )}

          {/* Company Information */}
          <div className="flex items-stretch rounded-lg overflow-hidden border border-primary/20 mb-6">
            {/* Accent bar */}
            <div className="w-1.5 bg-primary flex-shrink-0" />

            {/* Logo */}
            <div className="flex items-center px-4 py-3 bg-primary/5 border-r border-primary/15 flex-shrink-0">
              <img src={logoUrl} alt="Passport Lounge" className="h-14 w-auto object-contain" />
            </div>

            {/* Info */}
            <div className="flex-1 px-4 py-3">
              <p className="text-sm font-bold text-primary tracking-wide mb-0.5">PASSPORT LOUNGE</p>
              <p className="text-xs text-gray-400 mb-2.5">Premium Travel Solutions & Visa Services</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5">
                <span className="flex items-center gap-1.5 text-xs text-gray-600">
                  <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                  192 Trần Quang Khải, TP HCM, Vietnam
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Phone className="w-3 h-3 text-primary flex-shrink-0" />
                  0906 656 361
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-600">
                  <Globe className="w-3 h-3 text-primary flex-shrink-0" />
                  passport.cafe
                </span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-6 border-t border-gray-200 text-center">
            <p className="text-xs text-gray-600 mb-2">
              This is an electronic ticket issued by Passport Lounge
            </p>
            <p className="text-xs text-gray-500">
              Please present this ticket and a valid passport at check-in
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Trusted Travel Partner | 10+ Years Experience | 5000+ Happy Customers
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
