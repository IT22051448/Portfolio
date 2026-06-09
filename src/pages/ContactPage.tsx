import { BriefcaseBusiness, Code2, Mail, MapPin, Send } from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import AnimatedBackground from "../components/ui/AnimatedBackground";
import AnimatedSection, { AnimatedItem } from "../components/ui/AnimatedSection";
import PageHeader from "../components/ui/PageHeader";
import PageWrapper from "../components/ui/PageWrapper";
import { profile } from "../data/portfolio";
import {
  getContactFormEndpoint,
  submitContactForm,
  type ContactFormData,
} from "../lib/submitContactForm";
import { fadeUp, transition, viewportOnce } from "../lib/motion";

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}`, external: false },
  { icon: MapPin, label: profile.location, href: undefined, external: false },
  { icon: BriefcaseBusiness, label: "LinkedIn", href: profile.linkedin, external: true },
  { icon: Code2, label: "GitHub", href: profile.github, external: true },
];

const emptyForm: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function SuccessView() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Thank you for your message"
        description="Your message has been submitted successfully. I will reply as soon as possible."
      />
      <PageWrapper className="py-24">
        <div className="container-main">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={transition.slow}
            className="mx-auto max-w-xl"
          >
            <div className="card card-glow p-12 text-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10"
              >
                <Mail className="text-emerald-400" size={28} />
              </motion.div>
              <h2 className="font-display mt-6 text-2xl font-semibold text-foreground">Message received</h2>
              <p className="mt-3 text-muted">Thank you for getting in touch. I will respond as soon as possible.</p>
            </div>
          </motion.div>
        </div>
      </PageWrapper>
    </>
  );
}

export default function ContactPage() {
  const endpoint = getContactFormEndpoint();
  const [form, setForm] = useState<ContactFormData>(emptyForm);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [error, setError] = useState("");

  if (succeeded) {
    return <SuccessView />;
  }

  const updateField = (field: keyof ContactFormData, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (honeypot) return;

    setSubmitting(true);
    setError("");

    try {
      await submitContactForm(form);
      setSucceeded(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to send message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let us discuss an opportunity or project"
        description="Complete the form below and your message will be saved to my Google Sheet. You can also reach me using my professional email or social profiles."
      />

      <PageWrapper className="py-16 lg:py-24">
        <div className="container-main grid gap-8 xl:grid-cols-[1fr_1.6fr] xl:gap-12">
          <AnimatedSection stagger className="space-y-4">
            <AnimatedItem>
              <motion.div whileHover={{ y: -3 }} className="card card-glow skill-card-scan relative p-7">
                <h2 className="font-display text-xl font-semibold text-foreground">Contact details</h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  For job opportunities, collaborations, or questions about my projects, send a message using the form.
                </p>
                <div className="mt-6 space-y-3">
                  {contactLinks.map((link, i) => {
                    const content = (
                      <motion.div
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={viewportOnce}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-3 rounded-lg border border-border bg-background/30 p-4 text-sm text-muted transition-all duration-300 hover:border-accent/30 hover:text-foreground"
                      >
                        <link.icon size={18} className="shrink-0 text-accent-light" />
                        <span className="break-all">{link.label}</span>
                      </motion.div>
                    );

                    if (link.href) {
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noreferrer" : undefined}
                          className="focus-ring block"
                        >
                          {content}
                        </a>
                      );
                    }

                    return <div key={link.label}>{content}</div>;
                  })}
                </div>
              </motion.div>
            </AnimatedItem>
          </AnimatedSection>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={fadeUp}
            transition={{ ...transition.default, delay: 0.1 }}
          >
            <div className="card card-glow relative overflow-hidden p-7 sm:p-9">
              <AnimatedBackground variant="subtle" />
              <div className="relative">
                <h2 className="font-display text-xl font-semibold text-foreground">Send a message</h2>

                {!endpoint && (
                  <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-amber-200/90">
                    The contact form is in setup mode. Deploy the Google Apps Script in{" "}
                    <code className="rounded bg-background/60 px-1.5 py-0.5 text-xs">scripts/google-sheets-contact.gs</code>{" "}
                    and add the web app URL to{" "}
                    <code className="rounded bg-background/60 px-1.5 py-0.5 text-xs">VITE_GOOGLE_SHEETS_WEB_APP_URL</code>.
                  </div>
                )}

                <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-medium text-muted">
                      Name
                      <input
                        className="focus-ring input-field"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={(event) => updateField("name", event.target.value)}
                        placeholder="Your name"
                        required
                      />
                    </label>

                    <label className="text-sm font-medium text-muted">
                      Email
                      <input
                        className="focus-ring input-field"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={(event) => updateField("email", event.target.value)}
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-muted">
                    Subject
                    <input
                      className="focus-ring input-field"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={(event) => updateField("subject", event.target.value)}
                      placeholder="Reason for contacting me"
                      required
                    />
                  </label>

                  <label className="block text-sm font-medium text-muted">
                    Message
                    <textarea
                      className="focus-ring input-field min-h-40 resize-y"
                      name="message"
                      value={form.message}
                      onChange={(event) => updateField("message", event.target.value)}
                      placeholder="Write your message here..."
                      required
                    />
                  </label>

                  {error && <p className="text-sm text-rose-400">{error}</p>}

                  <motion.button
                    type="submit"
                    disabled={submitting || !endpoint}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="focus-ring inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send size={16} /> {submitting ? "Sending..." : "Send message"}
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </PageWrapper>
    </>
  );
}
