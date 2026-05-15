import { Hero } from "@/components/hero";
import { ProblemSection } from "@/components/problem-section";
import { Services } from "@/components/services";
import { Industries } from "@/components/industries";
import { WorkflowExamples } from "@/components/workflow-examples";
import { Pricing } from "@/components/pricing";
import { IntakeForm } from "@/components/intake-form";
import { About } from "@/components/about";
import { CtaSection } from "@/components/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <Services />
      <Industries />
      <WorkflowExamples />
      <Pricing />
      <IntakeForm />
      <About />
      <CtaSection />
    </>
  );
}
