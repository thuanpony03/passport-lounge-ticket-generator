import { getAirlineLogoUrl } from "@/lib/airlineLogos";

export interface TicketData {
  // Passenger Information
  passengerName: string;
  passengerType: string;

  // Flight Information
  airline: string;
  airlineCode: string;
  airlineLogoUrl: string;
  flightNumber: string;
  aircraftClass: string;
  bookingCode: string;

  // Departure Information
  departureAirportCode: string;
  departureAirportName: string;
  departureTerminal: string;
  departureTime: string;
  departureDate: string;

  // Arrival Information
  arrivalAirportCode: string;
  arrivalAirportName: string;
  arrivalTerminal: string;
  arrivalTime: string;

  // Additional Information
  baggage: string;
  seatNumber: string;
  bookingId: string;
  ticketNumber: string;
}

export const defaultTicketData: TicketData = {
  passengerName: "Ms. THUY TRANG LAM",
  passengerType: "Adult",
  airline: "VietJet Air",
  airlineCode: "VJ",
  airlineLogoUrl: getAirlineLogoUrl("VJ"),
  flightNumber: "VJ-828",
  aircraftClass: "Subclass Y (Economy)",
  bookingCode: "FBWD2T",
  departureAirportCode: "SGN",
  departureAirportName: "Ho Chi Minh City",
  departureTerminal: "Terminal 2",
  departureTime: "01:20",
  departureDate: "2024-03-15",
  arrivalAirportCode: "KIX",
  arrivalAirportName: "Osaka",
  arrivalTerminal: "Terminal 1",
  arrivalTime: "08:30",
  baggage: "20 kg",
  seatNumber: "12A",
  bookingId: "594892045",
  ticketNumber: "001",
};
