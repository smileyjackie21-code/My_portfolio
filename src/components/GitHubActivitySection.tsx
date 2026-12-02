import { AlertCircle, ArrowUpRight, GitBranch, GitFork, RefreshCw, Star, Users } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: {
    name: string;
  };
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#EAB308',
  Python: '#06B6D4',
  Java: '#F59E0B',
  'C++': '#2563EB',
  C: '#38BDF8',
  HTML: '#F97316',
  CSS: '#8B5CF6',
};

function formatEventLabel(type: string): string {
  switch (type) {
    case 'PushEvent':
      return 'Pushed commits to';
    case 'CreateEvent':
      return 'Created repository or branch in';
    case 'WatchEvent':
      return 'Starred';
    case 'ForkEvent':
      return 'Forked';
    case 'PullRequestEvent':
      return 'Opened pull request in';
    default:
      return 'Updated';
  }
}

export function GitHubActivitySection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const username = PROFILE.githubUsername;
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`),
        fetch(`https://api.github.com/users/${username}/events/public?per_page=8`),
      ]);

      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error('GitHub API rate limit reached temporarily. Please try again shortly.');
        }
        throw new Error(`Unable to fetch GitHub profile (HTTP ${userRes.status}).`);
      }

      const userData = (await userRes.json()) as GitHubUser;
      const reposData = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];
      const eventsData = eventsRes.ok ? ((await eventsRes.json()) as GitHubEvent[]) : [];

      setUser(userData);
      setRepos(Array.isArray(reposData) ? reposData : []);
      setEvents(Array.isArray(eventsData) ? eventsData : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not reach GitHub API. Check your connection and retry.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHubData();
  }, [fetchGitHubData]);

  const languageStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
    if (total === 0) return [];
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
        color: LANG_COLORS[name] || '#64748B',
      }));
  }, [repos]);

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    [repos],
  );

  return (
    <section id="github" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
              Live Open-Source Pulse
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white [text-wrap:balance]">
              GitHub repositories and contribution activity
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchGitHubData}
              disabled={loading}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <span>@{PROFILE.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-500/30 bg-rose-500/5 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  GitHub feed unavailable right now
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={fetchGitHubData}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Retry Fetch
            </button>
          </div>
        )}

        {!loading && !error && user && (
          <div className="mt-10 space-y-8">
            {/* Summary Metrics Row */}
            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white/90 p-6 sm:grid-cols-4 dark:border-slate-800 dark:bg-[#081124]/80">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Public Repositories
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                  {user.public_repos}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Total Stars
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                  {totalStars}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Followers
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                  <Users className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                  <span>{user.followers}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Following
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
                  {user.following}
                </p>
              </div>
            </div>

            {/* Language Distribution Bar */}
            {languageStats.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 dark:border-slate-800 dark:bg-[#081124]/80">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Repository Languages
                  </h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Computed from {repos.length} repositories
                  </span>
                </div>
                <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  {languageStats.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                      title={`${lang.name}: ${lang.pct}%`}
                    />
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {languageStats.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: lang.color }}
                      />
                      <span className="font-medium">{lang.name}</span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                        {lang.pct}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Repositories + Recent Activity Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="space-y-4 lg:col-span-2">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Latest Repositories
                </h3>
                {repos.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-[#081124]/80 dark:text-slate-300">
                    No public repositories found yet on @{PROFILE.githubUsername}.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {repos.slice(0, 6).map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-5 transition-colors hover:border-blue-500/60 dark:border-slate-800 dark:bg-[#081124]/80 dark:hover:border-cyan-400/50"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="truncate font-display text-base font-semibold text-slate-900 dark:text-white">
                              {repo.name}
                            </h4>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400" />
                          </div>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                            {repo.description || 'Repository hosted on GitHub.'}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center gap-3 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                          {repo.language && (
                            <span className="text-blue-600 dark:text-cyan-400">{repo.language}</span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Contribution Activity
                </h3>
                <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 dark:border-slate-800 dark:bg-[#081124]/80">
                  {events.length === 0 ? (
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Recent public contribution events appear here as commits, branches, and pull
                      requests are published on GitHub.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                      {events.slice(0, 6).map((evt) => (
                        <li key={evt.id} className="py-3 first:pt-0 last:pb-0">
                          <div className="flex items-start gap-2.5">
                            <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                            <div className="min-w-0">
                              <p className="text-xs text-slate-700 dark:text-slate-200">
                                {formatEventLabel(evt.type)}{' '}
                                <span className="font-mono font-medium text-slate-900 dark:text-white">
                                  {evt.repo.name.replace(`${PROFILE.githubUsername}/`, '')}
                                </span>
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                                {new Date(evt.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
