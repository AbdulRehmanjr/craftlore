import { Container } from "~/components/common/container";
import { CorporateAccordin } from "~/components/general/about/memberships/corporate/corporate-accordin";
import { CorporateMembershipForm } from "~/components/general/about/memberships/corporate/corporate-form";
import { MEMBERBANNER } from "~/constants/banner";
import { Banner } from "~/components/general/landing/banner";

export default function CorporatePage() {
  return (
    <>
    <Banner banner={MEMBERBANNER} />
    <section className="col-span-12 gap-4 bg-white">
    <Container className="my-8 grid grid-cols-1 gap-6 p-2 sm:my-12 sm:gap-8 md:my-16 md:grid-cols-2 md:gap-10 lg:my-24 lg:gap-12 xl:my-32">
        <CorporateAccordin />
        <CorporateMembershipForm />
      </Container>
    </section>
    </>
  );
}
