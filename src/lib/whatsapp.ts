export const WA_NUMBER = "91XXXXXXXXXX";

export const WA_MESSAGES = {
  booking: "Hi Abhinaya! I'd like to book a nail session 💅",
  availability: "Hi Abhinaya! I'd like to check your available nail appointment slots.",
  starterKit: "Hi Abhinaya! I'm interested in the Starter Vanity Kit. Could you share details?",
  bridalKit: "Hi Abhinaya! I'd like to know more about the Bridal Gift Kit.",
  blogLead: "Hi Abhinaya! I saw your blog and would love to book a nail session!",
} as const;

export function waLink(message: string): string {
  return `https://wa.me/${917538868865}?text=${encodeURIComponent(message)}`;
}