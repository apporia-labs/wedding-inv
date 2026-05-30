export type RSVPStatus = "attending" | "not_attending";
export type GuestStatus = "attending" | "pending" | "declined";

export type AllergyOption =
  | "gluten_free"
  | "lactose_free"
  | "vegetarian"
  | "vegan"
  | "nut_allergy"
  | "seafood_allergy"
  | "other";

export interface RSVPData {
  invitationId: string;
  fullName: string;
  status: RSVPStatus;
  guestCount: number;
  note?: string;
  phone?: string;
  email?: string;
  allergies?: AllergyOption[];
}

export interface RSVP extends RSVPData {
  id: string;
  createdAt: string;
}
