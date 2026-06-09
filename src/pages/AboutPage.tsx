import { Languages, MapPin, Target } from "lucide-react";
import { motion } from "motion/react";
import AboutSplitSection from "../components/ui/AboutSplitSection";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import AnimatedSection, { AnimatedItem } from "../components/ui/AnimatedSection";
import PageHeader from "../components/ui/PageHeader";
import PageWrapper from "../components/ui/PageWrapper";
import { aboutSections, profile } from "../data/portfolio";

const infoCards = [
  { icon: MapPin, title: "Location", content: profile.location },
  {
    icon: Target,
    title: "Current focus",
    content:
      "Software engineering, frontend and full-stack development, business intelligence, process automation, and Power Platform solutions.",
  },
  { icon: Languages, title: "Languages", content: "English, Tamil, and Sinhala" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title="Software engineering knowledge supported by real business experience"
        description="A detailed view of my background, education, technical interests, and the skills I have developed through university and professional work."
      />

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main space-y-16 lg:space-y-24">
          <AboutSplitSection
            eyebrow={aboutSections.academic.eyebrow}
            title={aboutSections.academic.title}
            image={aboutSections.academic.image}
            imageAlt={aboutSections.academic.imageAlt}
            imagePosition={aboutSections.academic.imagePosition}
            imageScale={aboutSections.academic.imageScale}
            imageWidth={aboutSections.academic.imageWidth}
            imageHeight={aboutSections.academic.imageHeight}
            content={aboutSections.academic.content}
          />

          <div className="section-divider" />

          <AboutSplitSection
            eyebrow={aboutSections.work.eyebrow}
            title={aboutSections.work.title}
            image={aboutSections.work.image}
            imageAlt={aboutSections.work.imageAlt}
            imagePosition={aboutSections.work.imagePosition}
            imageScale={aboutSections.work.imageScale}
            imageWidth={aboutSections.work.imageWidth}
            imageHeight={aboutSections.work.imageHeight}
            content={aboutSections.work.content}
            reversed
          />
        </div>
      </PageWrapper>

      <section className="section-alt relative">
        <AnimatedBackground variant="subtle" />
        <div className="container-main py-16 lg:py-20">
          <AnimatedSection stagger className="grid gap-4 sm:grid-cols-3">
            {infoCards.map((card) => (
              <AnimatedItem key={card.title}>
                <motion.div whileHover={{ y: -3 }} className="card card-glow h-full p-6">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="rounded-lg border border-border bg-background/50 p-2"
                    >
                      <card.icon className="text-accent-light" size={18} />
                    </motion.div>
                    <h2 className="font-display font-semibold text-foreground">{card.title}</h2>
                  </div>
                  <p className="mt-3 leading-7 text-muted">{card.content}</p>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
