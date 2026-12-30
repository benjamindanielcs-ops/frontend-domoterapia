import { BookingCta } from "@/features/landing/components/booking-cta";
import { Discover } from "@/features/landing/components/discover";
import { Hero } from "@/features/landing/components/hero";
import { ServicesOverview } from "@/features/landing/components/services-overview";
import { Space } from "@/features/landing/components/space";
import { Testimonials } from "@/features/landing/components/testimonials";
import { Therapists } from "@/features/landing/components/therapists";

export default function Home() {
  return (
    <>
      <Hero />
      <Discover />
      <ServicesOverview />
      <Space />
      <Therapists />
      <Testimonials />
      <BookingCta />
    </>
  );
}
