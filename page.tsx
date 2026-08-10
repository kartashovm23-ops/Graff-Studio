import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — Studio Graff",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
        Legal · demo content
      </p>
      <h1 className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
        Privacy policy
      </h1>
      <p className="mt-6 font-sans text-sm text-muted-gray">
        This is placeholder text for a design prototype. Studio Graff is a fictional studio and
        this page does not represent a real privacy policy. Before launch, replace this content
        with a policy describing what data is collected through the booking form, how it is
        stored, and how customers can request its deletion.
      </p>
    </section>
  );
}
