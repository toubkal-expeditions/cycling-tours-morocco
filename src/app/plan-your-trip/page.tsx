import ContactPage from "../contact/page";

const originalMetadata = {
  title: "Plan Your Trip | Cycling Tours Morocco",
  description:
    "Plan your personalised cycling adventure in Morocco. Choose your cycling style, destination, travel dates, group size and bike rental preferences.",
  icons: { icon: "/logo.svg" },
};

export default function PlanYourTripPage() {
  return <ContactPage />;
}

import { withCyclingSEO } from "@/cyclingSeo";
export const metadata = withCyclingSEO(originalMetadata,"/contact/");
