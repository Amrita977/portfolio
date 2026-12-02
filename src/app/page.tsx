import Image from "next/image";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from "@/data/portfolio";
import { Navbar } from "@/components/navbar";
import { PublicationsSection } from "@/components/publications-section";
import { StackSection } from "@/components/stack-section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  FlaskConical,
  FolderGit2,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-8 sm:py-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="font-mono text-xs">
                  <Award className="mr-1.5 h-3.5 w-3.5" />
                  GATE 2026 &amp; UGC-NET 2026 Qualified
                </Badge>
                <Badge variant="secondary" className="font-mono text-xs">
                  <MapPin className="mr-1.5 h-3.5 w-3.5 text-primary" />
                  {PROFILE.location}
                </Badge>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {PROFILE.name}
                </h1>
                <p className="text-lg font-medium text-primary sm:text-xl">
                  {PROFILE.tagline}
                </p>
              </div>

              <p className="max-w-2xl text-base leading-relaxed text-foreground/85">
                {PROFILE.objective}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={buttonVariants()}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Email Me
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <Link2 className="mr-2 h-4 w-4" />
                  {PROFILE.linkedinDisplay}
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.scholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "secondary" })}
                >
                  <GraduationCap className="mr-2 h-4 w-4" />
                  {PROFILE.scholarDisplay}
                  <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </a>
                <a
                  href="/Amrita_Rajvansh_ATS_Resume.pdf"
                  download="Amrita_Rajvansh_ATS_Resume.pdf"
                  className={buttonVariants({ variant: "outline" })}
                >
                  <Download className="mr-2 h-4 w-4" />
                  ATS Resume
                </a>
              </div>
            </div>

            <div className="flex justify-center min-w-0 lg:col-span-4 lg:justify-end">
              <div className="relative w-64 overflow-hidden rounded-xl border-2 border-primary bg-secondary p-2 sm:w-72">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg">
                  <Image
                    src={PROFILE.photo}
                    alt={PROFILE.name}
                    fill
                    priority
                    className="object-cover object-top grayscale transition-all duration-300 hover:grayscale-0"
                    sizes="(max-width: 768px) 256px, 288px"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {PROFILE.metrics.map((metric) => (
              <Card key={metric.label} className="border border-border bg-card">
                <CardContent className="p-5">
                  <p className="font-mono text-2xl font-bold text-primary sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-foreground/75">
                    {metric.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* National Academic Eligibility & Research Interests */}
        <section id="research" className="py-8 sm:py-10">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <Compass className="h-4 w-4" />
              <span>Academic Standing</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              National Eligibility &amp; Research Interests
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="border-2 border-primary bg-secondary/40 min-w-0 lg:col-span-5">
              <CardHeader>
                <div className="mb-2 flex items-center gap-2 text-primary">
                  <Award className="h-5 w-5" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Dual National Qualifier
                  </span>
                </div>
                <CardTitle className="text-lg leading-snug text-foreground">
                  National Academic Eligibility
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {PROFILE.eligibility.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-md border border-border bg-background p-3"
                  >
                    <p className="text-sm font-semibold text-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-primary">{item.detail}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border border-border bg-card min-w-0 lg:col-span-7">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg text-foreground">
                  <FlaskConical className="h-5 w-5 text-primary" />
                  <span>Primary Research Areas</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 sm:grid-cols-2">
                {PROFILE.researchAreas.map((area) => (
                  <div
                    key={area}
                    className="flex items-start gap-2.5 rounded-md border border-border bg-background p-3"
                  >
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      {area}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <Separator />

        {/* Education */}
        <section id="education" className="py-8 sm:py-10">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <GraduationCap className="h-4 w-4" />
              <span>Academic Background</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Education
            </h2>
          </div>

          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <Card key={edu.degree} className="border border-border bg-card">
                <CardHeader>
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <CardTitle className="text-lg text-foreground">
                      {edu.degree}
                    </CardTitle>
                    <Badge variant="secondary" className="w-fit font-mono text-xs">
                      <Calendar className="mr-1.5 h-3 w-3 text-primary" />
                      {edu.period}
                    </Badge>
                  </div>
                  <p className="text-sm font-medium text-primary">
                    {edu.institution}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Publications */}
        <PublicationsSection />

        <Separator />

        {/* Experience */}
        <section id="experience" className="py-8 sm:py-10">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <Briefcase className="h-4 w-4" />
              <span>Career &amp; Leadership</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Research &amp; Software Engineering Experience
            </h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp) => (
              <Card
                key={`${exp.role}-${exp.organization}`}
                className="border border-border bg-card"
              >
                <CardHeader className="pb-3">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2">
                      <CardTitle className="text-lg text-foreground">
                        {exp.role}
                      </CardTitle>
                      {exp.current && (
                        <Badge className="font-mono text-xs">Active</Badge>
                      )}
                    </div>
                    <Badge variant="secondary" className="w-fit font-mono text-xs">
                      <Calendar className="mr-1.5 h-3 w-3 text-primary" />
                      {exp.period}
                    </Badge>
                  </div>
                  <p className="text-sm font-semibold text-primary">
                    {exp.organization}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-sm leading-relaxed text-foreground/85">
                      {exp.summary}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Key Technical & Research Projects */}
        <section id="projects" className="py-8 sm:py-10">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <FolderGit2 className="h-4 w-4" />
              <span>Engineering &amp; IoT</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Key Technical &amp; Research Projects
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <Card
                key={project.title}
                className="border border-border bg-card transition-colors hover:border-primary"
              >
                <CardHeader className="pb-3">
                  <Badge className="mb-2 w-fit font-mono text-xs">
                    {project.category}
                  </Badge>
                  <CardTitle className="text-lg text-foreground">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {project.summary}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator />

        {/* Technical Stack */}
        <StackSection />

        <Separator />

        {/* Contact & Footer */}
        <footer id="contact" className="py-8 sm:py-10">
          <Card className="border border-border bg-secondary/40">
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  Open to Ph.D. Positions &amp; Research Collaborations
                </h2>
                <p className="text-sm text-foreground/80">
                  Reach out for doctoral research opportunities in AI, IoT,
                  cybersecurity, or scalable web engineering.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={buttonVariants()}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  {PROFILE.email}
                </a>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-foreground/75 sm:flex-row">
            <p>
              &copy; 2026 {PROFILE.name} — {PROFILE.location}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-primary"
              >
                <Link2 className="h-3.5 w-3.5" />
                <span>{PROFILE.linkedinDisplay}</span>
              </a>
              <a
                href={PROFILE.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-primary"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{PROFILE.scholarDisplay}</span>
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
