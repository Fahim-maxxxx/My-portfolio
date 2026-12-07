import { profile, type RepoItem } from "@/content/profile";

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics?: string[];
  fork: boolean;
   pushed_at?: string;
  updated_at?: string;
}

const EXCLUDED_REPOS = new Set(["pyrhon101"]);

export async function getGitHubRepos(): Promise<{
  repos: RepoItem[];
  totalPublicRepos: number;
  fromLiveApi: boolean;
}> {
  try {
    const res = await fetch(
      "https://api.github.com/users/Fahim-maxxxx/repos?per_page=100&sort=updated",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "fahim-shariar-portfolio",
        },
        next: { revalidate: 86400 },
      }
    );

    if (!res.ok) {
      return {
        repos: profile.fallbackRepos,
        totalPublicRepos: profile.fallbackRepos.length + 1,
        fromLiveApi: false,
      };
    }

    const raw = (await res.json()) as unknown;
    if (!Array.isArray(raw) || raw.length === 0) {
      return {
        repos: profile.fallbackRepos,
        totalPublicRepos: profile.fallbackRepos.length + 1,
        fromLiveApi: false,
      };
    }

    const typed = raw as GitHubApiRepo[];
    const filtered = typed.filter(
      (repo) => !repo.fork && !EXCLUDED_REPOS.has(repo.name)
    );

    if (filtered.length === 0) {
      return {
        repos: profile.fallbackRepos,
        totalPublicRepos: typed.length,
        fromLiveApi: false,
      };
    }

    const mapped: RepoItem[] = filtered.map((repo) => {
      const override = profile.repoMetadataOverrides[repo.name];
      const cleanDesc =
        repo.description?.trim() ||
        override?.description ||
        "Public software repository by Fahim Shariar on GitHub.";
      const cleanHomepage =
        repo.homepage?.trim() || override?.homepage || null;
      const cleanLanguage =
        repo.language?.trim() || override?.language || null;

      return {
        name: repo.name,
        description: cleanDesc,
        htmlUrl: repo.html_url,
        homepage: cleanHomepage,
        language: cleanLanguage,
        stars:
          typeof repo.stargazers_count === "number" &&
          repo.stargazers_count > 0
            ? repo.stargazers_count
            : 0,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        updatedAt: repo.updated_at || repo.pushed_at,
      };
    });

    return {
      repos: mapped,
      totalPublicRepos: typed.length,
      fromLiveApi: true,
    };
  } catch {
    return {
      repos: profile.fallbackRepos,
      totalPublicRepos: profile.fallbackRepos.length + 1,
      fromLiveApi: false,
    };
  }
}
