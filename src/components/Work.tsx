import {
  AudioWaveform,
  Code2,
  ExternalLink,
  FolderGit2,
  Layout,
  Presentation,
  Star,
} from "lucide-react";
import { profile, type RepoItem } from "@/content/profile";
import { Reveal } from "@/components/Reveal";

const HIGHLIGHT_ICONS = {
  layout: Layout,
  presentation: Presentation,
} as const;

export function Work({ repos }: { repos: RepoItem[] }) {
  const featured = profile.featuredProject;

  return (
    <section id="work" aria-labelledby="work-heading" className="section-pad">
      <div className="wrap">
        <Reveal>
          <h2
            id="work-heading"
            className="mb-3"
            style={{ fontSize: "clamp(30px, 4.4vw, 48px)" }}
          >
            Selected work
          </h2>
          <p className="mb-11 max-w-[54ch] text-[var(--mu)]">
            Assistive healthcare products, interface redesigns and open-source
            engineering from GitHub.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {/* Wide Featured Card: Transify Care (only place #8338EC brand violet appears as a small detail) */}
          <Reveal className="md:col-span-2">
            <article className="raised card-lift flex flex-col items-start gap-7 p-7 sm:p-9 lg:flex-row lg:items-center lg:gap-10">
              <div
                className="pressed relative grid h-24 w-24 shrink-0 place-items-center rounded-[28px]"
                style={{
                  boxShadow:
                    "var(--in), inset 0 0 0 1.5px rgba(131, 56, 236, 0.28)",
                }}
              >
                <AudioWaveform
                  size={38}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  style={{ color: featured.brandAccent }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: featured.brandAccent }}
                />
              </div>

              <div className="grid flex-1 gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-[26px] sm:text-[30px]">
                    {featured.title}
                  </h3>
                  <span
                    className="pressed inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[13px] font-medium text-[var(--tx)]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: featured.brandAccent }}
                    />
                    <span>Flagship platform</span>
                  </span>
                </div>

                <p className="max-w-[62ch] text-[16px] leading-[1.7] text-[var(--mu)]">
                  {featured.description}
                </p>

                <p className="max-w-[62ch] text-[15px] font-medium text-[var(--tx)]">
                  {featured.outcome}
                </p>

                <div className="mt-1 flex flex-wrap gap-2.5">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="pressed rounded-full px-3.5 py-1.5 text-[13px] font-bold text-[var(--acT)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn neu-btn-primary !px-6 !py-3 !text-[15px]"
                  >
                    <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>Open live platform</span>
                  </a>
                  <a
                    href={featured.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neu-btn !px-6 !py-3 !text-[15px]"
                  >
                    <Code2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    <span>View repository</span>
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary Transify design & Congress pitch highlights */}
          {profile.secondaryHighlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={idx * 0.06} className="h-full">
                <article className="raised card-lift flex h-full flex-col gap-4 p-7 sm:p-8">
                  <div className="pressed grid h-16 w-16 place-items-center rounded-[22px] text-[var(--acT)]">
                    <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                  </div>

                  <h3 className="text-[23px]">{item.title}</h3>
                  <p className="max-w-[54ch] text-[16px] text-[var(--mu)]">
                    {item.description}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="pressed rounded-full px-3.5 py-1 text-[13px] font-bold text-[var(--acT)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.href && item.linkLabel ? (
                    <div className="pt-2">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--acT)] transition-opacity hover:opacity-80"
                      >
                        <ExternalLink
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{item.linkLabel}</span>
                      </a>
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* GitHub Repositories Grid */}
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-6 text-[24px]">From GitHub</h3>
          </Reveal>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {repos.length === 0 ? (
              <div className="pressed rounded-[26px] p-8 text-center md:col-span-2 lg:col-span-3">
                <p className="mb-4 text-[var(--mu)]">
                  No public repositories to show right now.
                </p>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neu-btn !px-6 !py-3 !text-[15px]"
                >
                  Browse GitHub profile
                </a>
              </div>
            ) : null}
            {repos.map((repo, idx) => (
              <Reveal key={repo.name} delay={Math.min(idx * 0.05, 0.2)} className="h-full">
                <article className="raised card-lift flex h-full flex-col gap-4 p-7">
                  <div className="flex items-start justify-between gap-3">
                    <div className="pressed grid h-12 w-12 shrink-0 place-items-center rounded-[18px] text-[var(--acT)]">
                      <FolderGit2
                        size={22}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {repo.language ? (
                        <span className="pressed rounded-full px-3.5 py-1 text-[13px] font-bold text-[var(--acT)]">
                          {repo.language}
                        </span>
                      ) : null}
                      {repo.stars > 0 ? (
                        <span
                          className="pressed inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold text-[var(--tx)]"
                          aria-label={`${repo.stars} stars`}
                        >
                          <Star
                            size={14}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="text-[var(--acT)]"
                          />
                          <span>{repo.stars}</span>
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <h3 className="text-[20px] break-words">
                    {repo.name.replace(/-/g, " ").trim()}
                  </h3>

                  <p className="text-[15px] leading-[1.65] text-[var(--mu)]">
                    {repo.description}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--acT)] transition-opacity hover:opacity-80"
                    >
                      <Code2 size={16} strokeWidth={1.5} aria-hidden="true" />
                      <span>Repository</span>
                    </a>
                    {repo.homepage ? (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--tx)] transition-colors hover:text-[var(--acT)]"
                      >
                        <ExternalLink
                          size={16}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>Live site</span>
                      </a>
                    ) : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
