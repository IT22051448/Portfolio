import { Award, BookOpen, Briefcase, Check, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import AnimatedSection, { AnimatedItem } from "../components/ui/AnimatedSection";
import PageHeader from "../components/ui/PageHeader";
import PageWrapper from "../components/ui/PageWrapper";
import SectionTitle from "../components/ui/SectionTitle";
import SkillToolkit from "../components/ui/SkillToolkit";
import TechBadge from "../components/ui/TechBadge";
import { achievements, education, experiences } from "../data/portfolio";
import { fadeUp, transition, viewportOnce } from "../lib/motion";

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience & achievements"
        title="Professional growth across operations, business intelligence, and technology"
        description="My work experience has developed both technical and business skills, from financial-crime operations and quality control to dashboards, applications, automation, testing, and stakeholder reporting."
      />

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main">
          <SectionTitle eyebrow="Career" title="Work experience" />
          <div className="relative mt-12 space-y-8">
            {experiences.map((experience, index) => (
              <motion.article
                key={`${experience.company}-${experience.period}`}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
                transition={{ ...transition.default, delay: index * 0.1 }}
                className="relative grid gap-6 xl:grid-cols-[220px_1fr]"
              >
                <div className="relative hidden xl:block">
                  <div className="sticky top-28">
                    <motion.p
                      className="font-display text-sm font-semibold text-accent-light"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={viewportOnce}
                    >
                      {experience.period}
                    </motion.p>
                    <p className="mt-1 text-xs text-muted">{experience.location}</p>
                  </div>
                </div>

                <motion.div whileHover={{ y: -3 }} className="card card-glow skill-card-scan relative p-6 sm:p-8">
                  <motion.div
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-accent via-highlight to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.8 }}
                    style={{ transformOrigin: "left" }}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-medium text-accent-light">{experience.company}</p>
                      <h3 className="font-display mt-1 text-xl font-semibold text-foreground lg:text-2xl">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted xl:hidden">
                        {experience.period} · {experience.location}
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background/50"
                    >
                      <Briefcase className="text-accent-light" size={18} />
                    </motion.div>
                  </div>

                  <p className="mt-5 text-base leading-8 text-foreground/85">{experience.summary}</p>

                  <ul className="mt-5 space-y-3">
                    {experience.highlights.map((highlight, hi) => (
                      <motion.li
                        key={highlight}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={viewportOnce}
                        transition={{ delay: hi * 0.05 }}
                        className="flex gap-3 text-sm leading-7 text-muted lg:text-base"
                      >
                        <Check className="mt-1 shrink-0 text-accent" size={16} />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {experience.technologies && (
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {experience.technologies.map((technology) => (
                        <TechBadge key={technology}>{technology}</TechBadge>
                      ))}
                    </div>
                  )}
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </PageWrapper>

      {/* Qualifications — moved from About */}
      <section className="section-alt relative">
        <AnimatedBackground variant="subtle" />
        <AnimatedSection>
          <div className="container-main py-16 lg:py-24">
            <SectionTitle eyebrow="Qualifications" title="Degree & modules" />
            <div className="mt-10 grid gap-6 xl:grid-cols-2 xl:gap-10">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
                transition={transition.default}
                whileHover={{ y: -3 }}
                className="card card-glow relative overflow-hidden p-8"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                  <GraduationCap className="text-accent-light" size={32} />
                </motion.div>
                <h3 className="font-display mt-5 text-2xl font-semibold text-foreground">{education.qualification}</h3>
                <p className="mt-2 font-medium text-accent-light">Specialising in {education.specialization}</p>
                <p className="mt-4 text-foreground/90">{education.institution}</p>
                <p className="mt-1 text-sm text-muted">{education.period}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-lg border border-border bg-background/40 p-4">
                    <p className="font-display text-xl font-semibold text-foreground">{education.cumulativeGpa}</p>
                    <p className="mt-1 text-xs text-muted">Cumulative GPA</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background/40 p-4">
                    <p className="font-display text-xl font-semibold text-foreground">{education.latestSemesterGpa}</p>
                    <p className="mt-1 text-xs text-muted">Latest semester GPA</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={fadeUp}
                transition={{ ...transition.default, delay: 0.1 }}
                whileHover={{ y: -3 }}
                className="card card-glow p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg border border-border bg-background/50 p-2">
                    <BookOpen className="text-accent-light" size={18} />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">Relevant university modules</h3>
                </div>
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {education.relevantModules.map((module, i) => (
                    <motion.div
                      key={module}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={viewportOnce}
                      transition={{ delay: i * 0.04, duration: 0.4 }}
                      whileHover={{ scale: 1.02 }}
                      className="rounded-lg border border-border bg-background/30 px-4 py-3 text-sm text-muted transition-colors duration-200 hover:border-accent/20 hover:text-foreground"
                    >
                      {module}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main">
          <SkillToolkit />
        </div>
      </PageWrapper>

      <section className="section-alt relative">
        <AnimatedBackground variant="subtle" />
        <div className="container-main py-16 lg:py-24">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="rounded-lg border border-border bg-background/50 p-2"
            >
              <Award className="text-highlight-light" size={20} />
            </motion.div>
            <SectionTitle title="Achievements" />
          </div>
          <AnimatedSection stagger className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {achievements.map((achievement) => (
              <AnimatedItem key={achievement.title}>
                <motion.article whileHover={{ y: -4 }} className="card card-glow h-full p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-accent-light">
                    {achievement.organization} · {achievement.period}
                  </p>
                  <h3 className="font-display mt-3 text-lg font-semibold text-foreground">{achievement.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{achievement.description}</p>
                </motion.article>
              </AnimatedItem>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
