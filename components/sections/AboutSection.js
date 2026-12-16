import Image from "next/image";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { profileContent } from "@/content/profile";
import { siteConfig } from "@/content/site";

export function AboutSection() {
  const { about, education, certifications } = profileContent;

  return (
    <section
      id="about"
      className="border-t border-[var(--border)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--teal)]">
            01 // {about.heading}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text)] sm:text-4xl">
            {about.subheading}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="surface-card overflow-hidden rounded-2xl p-3">
              <div className="relative aspect-square overflow-hidden rounded-xl bg-[var(--bg)]">
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  width={about.photo.width}
                  height={about.photo.height}
                  sizes="(max-width: 768px) 92vw, 340px"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 px-1 text-sm text-[var(--text-muted)]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--teal)]"
                  aria-hidden="true"
                />
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-[var(--teal)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    Education
                  </h3>
                </div>
                <ul className="mt-4 space-y-4">
                  {education.map((item) => (
                    <li
                      key={item.id}
                      className="border-l-2 border-[var(--border-strong)] pl-3.5"
                    >
                      <p className="font-medium text-[var(--text)]">
                        {item.degree}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {item.institution}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--amber)]">
                        {item.period} · {item.status}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-[var(--teal)]">
                  <Award className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-[var(--text)]">
                    Certifications
                  </h3>
                </div>
                <ul className="mt-4 space-y-4">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="border-l-2 border-[var(--border-strong)] pl-3.5"
                    >
                      <p className="font-medium text-[var(--text)]">
                        {cert.title}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {cert.issuer}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
