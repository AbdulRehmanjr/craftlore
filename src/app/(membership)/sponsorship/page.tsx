import { Container } from "~/components/common/container";
import { SponsorAccordin } from "~/components/general/about/memberships/sponsorship/sponsor-accordin";
import { SponsorMemberShipForm } from "~/components/general/about/memberships/sponsorship/sponsorship-form";
import { Banner } from "~/components/general/landing/banner";
import { MEMBERBANNER } from "~/constants/banner";

export default function SponsorshipPage() {
  return (
    <>
      <Banner banner={MEMBERBANNER} />
      <section className="col-span-12 gap-4 bg-white">
        <Container className="my-8 grid grid-cols-1 gap-6 p-2 sm:my-12 sm:gap-8 md:my-16 md:grid-cols-2 md:gap-10 lg:my-24 lg:gap-12 xl:my-32">
          <SponsorAccordin />
          <SponsorMemberShipForm />
        </Container>
      </section>
    </>
  );
}
