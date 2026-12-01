import type { Metadata } from "next";
import { Intro } from "@/components/home/Intro";
import { Method } from "@/components/home/Method";
import { Panorama } from "@/components/home/Panorama";
import { CtaBand } from "@/components/ui/CtaBand";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Panorama />
      <Intro />
      <Method />
      <CtaBand
        title={[
          <>Hai un componente</>,
          <>
            <em>da realizzare?</em>
          </>,
        ]}
        text={
          <p>
            Bastano due righe sul problema, anche senza disegno. Ne parliamo direttamente e ti diciamo come lo
            faremmo.
          </p>
        }
      />
    </>
  );
}
