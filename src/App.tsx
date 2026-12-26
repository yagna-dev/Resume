import { useEffect, useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { formatResumePlainText, resumeData } from './resumeData';

function SectionHeading({ title }: { title: string }) {
  return (
    <h2 className="mb-[4px] border-b border-[#cbd5e1] pb-[2px] text-[12.2px] font-bold tracking-[0.4px] text-[#1e3a8a] uppercase">
      {title}
    </h2>
  );
}

function TagBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center whitespace-nowrap rounded-[3px] border border-[#bfdbfe] bg-[#eff6ff] px-[4.5px] py-[1px] text-[8.8px] leading-[1.2] font-semibold text-[#1e40af]">
      {label}
    </span>
  );
}

function BulletList({
  items,
  boldPrefix = false,
}: {
  items: string[];
  boldPrefix?: boolean;
}) {
  return (
    <ul className="mt-[1.5px] space-y-[1.6px] pl-[12px]">
      {items.map((item) => {
        const colonIdx = boldPrefix ? item.indexOf(':') : -1;
        return (
          <li
            key={item}
            className="relative pl-[2px] text-[10.1px] leading-[1.29] text-[#334155]"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[9px] top-[0px] text-[10.1px] font-bold text-[#475569]"
            >
              •
            </span>
            {colonIdx > 0 ? (
              <>
                <span className="font-semibold text-[#0f172a]">
                  {item.slice(0, colonIdx + 1)}
                </span>
                {item.slice(colonIdx + 1)}
              </>
            ) : (
              item
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Bitra Yagna Narayana — Resume 2026';
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(formatResumePlainText(resumeData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const certRows = resumeData.certifications.left.map((leftCert, index) => ({
    left: leftCert,
    right: resumeData.certifications.right[index],
  }));

  return (
    <div className="min-h-screen bg-[#e2e8f0]">
      {/* Non-printing toolbar */}
      <header className="no-print sticky top-0 z-10 border-b border-slate-300 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-900">
              Bitra_Yagna_Narayana_Resume_2026.pdf
            </span>
            <span className="text-xs text-slate-500">
              1 Page · US Letter (8.5 × 11 in) · Select “Save as PDF” in the print dialog
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Plain Text</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#1e3a8a] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1e40af]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Save / Export PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Printable sheet container */}
      <main className="print-container flex justify-center overflow-x-auto px-4 py-8">
        <article className="resume-sheet shrink-0" aria-label="Resume of Bitra Yagna Narayana">
          {/* Header */}
          <div className="mb-[8.5px] border-b-[1.5px] border-[#1e3a8a] pb-[6.5px] text-center">
            <h1 className="text-[26.6px] leading-[1.12] font-extrabold tracking-[0.8px] text-[#0f172a]">
              {resumeData.name}
            </h1>
            <p className="mt-[3px] text-[12.8px] leading-[1.2] font-bold tracking-[1.1px] text-[#1d4ed8]">
              {resumeData.role}
            </p>
            <div className="mt-[6px] flex items-center justify-center gap-x-[5px] whitespace-nowrap text-[9.5px] leading-[1.25] text-[#334155]">
              <a
                href={`mailto:${resumeData.email}`}
                className="inline-flex items-center gap-[3.5px] text-[#334155] no-underline hover:text-[#1d4ed8]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#475569]"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{resumeData.email}</span>
              </a>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <span className="inline-flex items-center gap-[3.5px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#475569]"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{resumeData.phone}</span>
              </span>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <span className="inline-flex items-center gap-[3.5px]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#475569]"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{resumeData.location}</span>
              </span>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <a
                href={resumeData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-[3.5px] font-medium text-[#1d4ed8] no-underline hover:underline"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#1d4ed8]"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
                <span>{resumeData.linkedinLabel}</span>
              </a>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <a
                href={resumeData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-[3.5px] font-medium text-[#1d4ed8] no-underline hover:underline"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#1d4ed8]"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                <span>{resumeData.githubLabel}</span>
              </a>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <a
                href={resumeData.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-[3.5px] font-medium text-[#1d4ed8] no-underline hover:underline"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#1d4ed8]"
                >
                  <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
                </svg>
                <span>{resumeData.leetcodeLabel}</span>
              </a>
              <span aria-hidden="true" className="text-[#64748b]">
                •
              </span>
              <a
                href={resumeData.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-[3.5px] font-medium text-[#1d4ed8] no-underline hover:underline"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[10.5px] w-[10.5px] shrink-0 text-[#1d4ed8]"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                  <path d="M2 12h20" />
                </svg>
                <span>{resumeData.portfolioLabel}</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Professional Summary" />
            <p className="text-[9.9px] leading-[1.35] text-[#334155]">
              {resumeData.summary}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Technical Skills" />
            <div className="grid grid-cols-[120px_1fr] gap-y-[2.2px] text-[10.2px] leading-[1.3]">
              {resumeData.skills.map((skill) => (
                <div key={skill.label} className="contents">
                  <span className="font-bold text-[#0f172a]">{skill.label}</span>
                  <span className="text-[#334155]">{skill.value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Education" />
            <div className="space-y-[4px]">
              {resumeData.education.map((edu) => (
                <div key={edu.institution}>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[11px] font-bold text-[#0f172a]">
                      {edu.institution}
                    </span>
                    <span className="shrink-0 text-[10.2px] font-medium text-[#334155]">
                      {edu.period}
                    </span>
                  </div>
                  <div className="mt-[0.5px] flex items-baseline justify-between gap-4">
                    <span className="text-[10.2px] font-medium text-[#1d4ed8]">
                      {edu.degree}
                    </span>
                    <span className="shrink-0 text-[10.2px] font-medium text-[#334155]">
                      {edu.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Key Projects" />
            <div className="space-y-[5px]">
              {resumeData.projects.map((project) => (
                <div key={project.title}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-nowrap items-center gap-[4px]">
                      <span className="whitespace-nowrap text-[11.1px] font-bold text-[#0f172a]">
                        {project.title}
                      </span>
                      {project.tags.map((tag) => (
                        <TagBadge key={tag} label={tag} />
                      ))}
                    </div>
                    <div className="flex shrink-0 items-center gap-[8px]">
                      <div className="flex items-center gap-[5px] text-[9.2px] leading-none font-medium text-[#1d4ed8]">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#1d4ed8] no-underline hover:underline"
                        >
                          [{project.liveLabel}]
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#1d4ed8] no-underline hover:underline"
                        >
                          [GitHub]
                        </a>
                      </div>
                      <span className="shrink-0 text-[10.5px] font-medium text-[#334155]">
                        {project.year}
                      </span>
                    </div>
                  </div>
                  <BulletList items={project.bullets} />
                </div>
              ))}
            </div>
          </section>

          {/* Virtual Internships */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Virtual Internships" />
            <div className="space-y-[4.5px]">
              {resumeData.internships.map((internship) => (
                <div key={internship.title}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-[5px]">
                      <span className="text-[10.9px] font-bold text-[#0f172a]">
                        {internship.title}
                      </span>
                      <TagBadge label={internship.organization} />
                    </div>
                    <div className="flex shrink-0 items-center gap-[8px]">
                      {internship.certificateUrl && (
                        <a
                          href={internship.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9.2px] leading-none font-medium text-[#1d4ed8] no-underline hover:underline"
                        >
                          [Certificate]
                        </a>
                      )}
                      <span className="shrink-0 text-[10.2px] font-medium text-[#334155]">
                        {internship.period}
                      </span>
                    </div>
                  </div>
                  <BulletList items={internship.bullets} />
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-[8.5px]">
            <SectionHeading title="Certifications" />
            <div className="grid grid-cols-[0.98fr_1.14fr] gap-x-[12px]">
              {certRows.map((row) => (
                <div key={row.left.name} className="contents">
                  <div className="flex items-baseline justify-between gap-2 border-b border-[#e2e8f0] py-[2.6px]">
                    <span className="inline-flex min-w-0 items-baseline gap-[4px]">
                      <span className="text-[10px] leading-[1.24] font-bold text-[#0f172a]">
                        {row.left.name}
                      </span>
                      {row.left.verifyUrl && (
                        <a
                          href={row.left.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="shrink-0 text-[8.8px] leading-none font-medium text-[#1d4ed8] no-underline hover:underline"
                        >
                          [Verify]
                        </a>
                      )}
                    </span>
                    <span className="shrink-0 text-[9.4px] leading-[1.24] text-[#475569]">
                      {row.left.issuer}
                    </span>
                  </div>
                  {row.right ? (
                    <div className="flex items-baseline justify-between gap-2 border-b border-[#e2e8f0] py-[2.6px]">
                      <span className="inline-flex min-w-0 items-baseline gap-[4px]">
                        <span className="text-[10px] leading-[1.24] font-bold text-[#0f172a]">
                          {row.right.name}
                        </span>
                        {row.right.verifyUrl && (
                          <a
                            href={row.right.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="shrink-0 text-[8.8px] leading-none font-medium text-[#1d4ed8] no-underline hover:underline"
                          >
                            [Verify]
                          </a>
                        )}
                      </span>
                      <span className="shrink-0 text-[9.4px] leading-[1.24] text-[#475569]">
                        {row.right.issuer}
                      </span>
                    </div>
                  ) : (
                    <div />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Achievements */}
          <section>
            <SectionHeading title="Achievements" />
            <BulletList items={resumeData.achievements} boldPrefix />
          </section>
        </article>
      </main>
    </div>
  );
}
