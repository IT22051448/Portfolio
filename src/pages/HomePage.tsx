import {
  ArrowRight,
  Briefcase,
  BriefcaseBusiness,
  Code2,
  Download,
  Mail,
  MapPin,
} from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import AnimatedSection, { AnimatedItem } from "../components/ui/AnimatedSection";
import { ButtonAnchor, ButtonLink } from "../components/ui/Button";
import HeroHighlightPanel from "../components/ui/HeroHighlightPanel";
import ProfileImagePlaceholder from "../components/ui/ProfileImagePlaceholder";
import ProjectCard from "../components/ui/ProjectCard";
import SectionTitle from "../components/ui/SectionTitle";
import { academicProjects, profile, skillGroups } from "../data/portfolio";
import { fadeUp, slideInLeft, transition } from "../lib/motion";

export default function HomePage() {
  return (
    <>
      {/* Hero — image | about | highlights */}
      <section className="ambient-bg relative border-b border-border">
        <AnimatedBackground variant="hero" />
        <div className="gradient-orb -left-32 top-20 h-96 w-96 bg-accent/25" />
        <div
          className="gradient-orb right-0 top-1/3 h-72 w-72 bg-highlight/20"
          style={{ animationDelay: "-4s" }}
        />

        <div className="container-bleed relative py-14 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(160px,200px)_minmax(0,1fr)_minmax(340px,440px)] lg:gap-8 xl:gap-10">
            {/* Left — profile image, aligned with "Hello, I am" */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ ...transition.slow, delay: 0.1 }}
              className="mx-auto w-full max-w-[220px] self-start lg:mx-0 lg:pt-14"
            >
              <ProfileImagePlaceholder />
            </motion.div>

            {/* Middle — about me */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={slideInLeft}
              transition={transition.slow}
              className="flex min-h-full flex-col"
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface-elevated/60 px-4 py-1.5"
              >
                <motion.span
                  className="h-1.5 w-1.5 rounded-full bg-accent-light"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-xs font-medium text-muted">Open to opportunities</span>
              </motion.div>

              <p className="mt-6 text-sm font-medium tracking-wide text-accent-light">Hello, I am</p>
              <h1 className="font-display mt-2 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl xl:text-6xl">
                {profile.name}
              </h1>
              <h2 className="mt-3 text-lg font-medium text-muted sm:text-xl xl:text-2xl">{profile.role}</h2>
              <p className="mt-5 flex-1 text-sm leading-7 text-muted-dark sm:text-base sm:leading-8 lg:pr-4">
                {profile.heroIntroduction}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 lg:mt-auto lg:pt-6">
                <ButtonLink to="/projects" variant="primary">
                  View projects <ArrowRight size={16} />
                </ButtonLink>
                <ButtonLink to="/contact" variant="outline">
                  Get in touch <Mail size={16} />
                </ButtonLink>
                <ButtonAnchor
                  href={profile.resume}
                  download={profile.resumeFileName}
                  variant="secondary"
                >
                  <Download size={16} /> Download CV
                </ButtonAnchor>
              </div>

              <div className="mt-7 flex items-center gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="focus-ring text-muted transition-colors duration-300 hover:text-accent-light"
                >
                  <Code2 size={20} />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="focus-ring text-muted transition-colors duration-300 hover:text-accent-light"
                >
                  <BriefcaseBusiness size={20} />
                </a>
                <span className="h-4 w-px bg-border" />
                <span className="flex items-center gap-1.5 text-sm text-muted">
                  <MapPin size={14} /> {profile.location}
                </span>
              </div>
            </motion.div>

            {/* Right — role & stats */}
            <div className="h-full lg:min-h-full">
              <HeroHighlightPanel />
            </div>
          </div>
        </div>

        <div className="section-divider" />
      </section>

      {/* Skills */}
      <section className="relative py-20 lg:py-28">
        <AnimatedBackground variant="subtle" />
        <div className="container-main relative">
          <SectionTitle
            eyebrow="Expertise"
            title="Software engineering, data, and automation"
            description="My experience covers application development, system design, microservices, data visualisation, workflow automation, databases, and deployment tools."
          />
          <AnimatedSection stagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, i) => (
              <AnimatedItem key={group.title}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="card card-glow skill-card-scan relative h-full overflow-hidden p-6"
                >
                  <motion.div
                    className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-accent/5"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}
                  />
                  <h3 className="font-display relative text-base font-semibold text-foreground">{group.title}</h3>
                  <div className="relative mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider container-main" />

      {/* Projects */}
      <section className="section-alt relative py-20 lg:py-28">
        <AnimatedBackground variant="subtle" />
        <div className="container-main relative">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Selected work"
              title="Featured projects"
              description="Projects representing my work in microservices, frontend development, APIs, real-time systems, and deployment."
            />
            <Link
              to="/projects"
              className="focus-ring inline-flex shrink-0 items-center gap-2 text-sm font-medium text-accent-light transition-colors hover:text-foreground"
            >
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {academicProjects.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-main py-20 lg:py-28">
        <AnimatedSection>
          <div className="card-glow relative overflow-hidden rounded-2xl border border-border bg-surface-elevated">
            <AnimatedBackground variant="subtle" />
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-highlight/10" />
            <div className="relative flex flex-col gap-6 p-8 sm:flex-row sm:items-start sm:p-12 lg:p-16">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="shrink-0 rounded-xl border border-border bg-background/50 p-3"
              >
                <Briefcase className="text-accent-light" size={24} />
              </motion.div>
              <div className="flex-1">
                <p className="eyebrow">Let us connect</p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-foreground sm:text-4xl xl:text-5xl">
                  Looking for a software engineer with business and data experience?
                </h2>
                <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">
                  I am interested in software engineering, frontend, full-stack, business intelligence, and Power
                  Platform opportunities where I can continue learning and contribute to real products.
                </p>
                <ButtonLink to="/contact" variant="primary" className="mt-8">
                  Send a message <ArrowRight size={16} />
                </ButtonLink>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
