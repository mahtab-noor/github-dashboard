import { useState, useEffect, useMemo } from "react";

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  TypeScript: "#3178c6",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  PHP: "#4F5D95",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
  Shell: "#89e051",
  "Jupyter Notebook": "#DA5B0B",
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0d1117",
    color: "#c9d1d9",
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
    padding: "24px",
    boxSizing: "border-box",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    paddingBottom: "20px",
    marginBottom: "24px",
    borderBottom: "1px solid #30363d",
  },
  brandWrap: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  brand: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 600,
    color: "#f0f6fc",
  },
  subtitle: {
    margin: 0,
    fontSize: "13px",
    color: "#8b949e",
  },
  searchForm: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
  },
  input: {
    backgroundColor: "#0d1117",
    color: "#c9d1d9",
    border: "1px solid #30363d",
    borderRadius: "6px",
    padding: "8px 12px",
    fontSize: "14px",
    outline: "none",
    minWidth: "200px",
  },
  select: {
    backgroundColor: "#21262d",
    color: "#c9d1d9",
    border: "1px solid #30363d",
    borderRadius: "6px",
    padding: "8px 10px",
    fontSize: "13px",
    outline: "none",
    cursor: "pointer",
  },
  button: {
    backgroundColor: "#238636",
    color: "#ffffff",
    border: "1px solid rgba(240, 246, 252, 0.1)",
    borderRadius: "6px",
    padding: "8px 16px",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
  },
  card: {
    backgroundColor: "#161b22",
    border: "1px solid #30363d",
    borderRadius: "6px",
    padding: "20px",
  },
  avatar: {
    width: "100%",
    maxWidth: "220px",
    borderRadius: "50%",
    border: "1px solid #30363d",
    display: "block",
    margin: "0 auto 16px auto",
  },
  profileName: {
    margin: "0 0 4px 0",
    fontSize: "21px",
    fontWeight: 600,
    color: "#f0f6fc",
  },
  profileLogin: {
    margin: "0 0 12px 0",
    fontSize: "15px",
    color: "#8b949e",
  },
  bio: {
    fontSize: "14px",
    lineHeight: 1.5,
    color: "#c9d1d9",
    margin: "0 0 14px 0",
  },
  metaList: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "13px",
    color: "#8b949e",
    borderTop: "1px solid #21262d",
    paddingTop: "12px",
  },
  metaLink: {
    color: "#58a6ff",
    textDecoration: "none",
    wordBreak: "break-word",
  },
  profileLink: {
    display: "block",
    marginTop: "16px",
    width: "100%",
    textAlign: "center",
    backgroundColor: "#21262d",
    color: "#f0f6fc",
    border: "1px solid #30363d",
    borderRadius: "6px",
    padding: "8px 0",
    fontSize: "14px",
    fontWeight: 500,
    textDecoration: "none",
    boxSizing: "border-box",
  },
  mainCol: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    minWidth: 0,
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "16px",
  },
  kpiLabel: {
    fontSize: "12px",
    color: "#8b949e",
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: "8px",
  },
  kpiValue: {
    fontSize: "28px",
    fontWeight: 600,
    color: "#f0f6fc",
    margin: 0,
  },
  sectionTitle: {
    margin: "0 0 14px 0",
    fontSize: "16px",
    fontWeight: 600,
    color: "#f0f6fc",
  },
  barRow: {
    marginBottom: "12px",
  },
  barLabelRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "13px",
    marginBottom: "5px",
  },
  barTrack: {
    width: "100%",
    height: "8px",
    backgroundColor: "#21262d",
    borderRadius: "4px",
    overflow: "hidden",
  },
  tableHeaderRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "14px",
  },
  controlsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    alignItems: "center",
  },
  countTag: {
    fontSize: "12px",
    color: "#8b949e",
    marginLeft: "8px",
    fontWeight: 400,
  },
  tableWrap: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px",
  },
  th: {
    textAlign: "left",
    padding: "10px 8px",
    borderBottom: "1px solid #30363d",
    color: "#8b949e",
    fontWeight: 500,
    fontSize: "12px",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "12px 8px",
    borderBottom: "1px solid #21262d",
    verticalAlign: "top",
  },
  repoLink: {
    color: "#58a6ff",
    textDecoration: "none",
    fontWeight: 600,
  },
  repoDesc: {
    margin: "4px 0 0 0",
    fontSize: "12px",
    color: "#8b949e",
    maxWidth: "320px",
  },
  langBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    color: "#c9d1d9",
    backgroundColor: "#21262d",
    border: "1px solid #30363d",
    borderRadius: "12px",
    padding: "2px 8px",
    whiteSpace: "nowrap",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    display: "inline-block",
  },
  errorBox: {
    backgroundColor: "rgba(248, 81, 73, 0.1)",
    border: "1px solid rgba(248, 81, 73, 0.4)",
    color: "#f85149",
    padding: "14px 16px",
    borderRadius: "6px",
    marginBottom: "20px",
    fontSize: "14px",
  },
  statusText: {
    textAlign: "center",
    padding: "60px 16px",
    color: "#8b949e",
    fontSize: "15px",
  },
};

function formatUrl(url) {
  if (!url) return "";
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

function ProfileSidebar({ profile }) {
  return (
    <aside style={styles.card}>
      <img
        src={profile.avatar_url}
        alt={profile.login}
        style={styles.avatar}
      />
      <h2 style={styles.profileName}>{profile.name || profile.login}</h2>
      <p style={styles.profileLogin}>@{profile.login}</p>
      {profile.bio && <p style={styles.bio}>{profile.bio}</p>}

      <div style={styles.metaList}>
        {profile.company && <span>Company: {profile.company}</span>}
        {profile.location && <span>Location: {profile.location}</span>}
        {profile.blog && (
          <span>
            Website:{" "}
            <a
              href={formatUrl(profile.blog)}
              target="_blank"
              rel="noreferrer"
              style={styles.metaLink}
            >
              {profile.blog}
            </a>
          </span>
        )}
        <span>Joined: {new Date(profile.created_at).toLocaleDateString()}</span>
      </div>

      <a
        href={profile.html_url}
        target="_blank"
        rel="noreferrer"
        style={styles.profileLink}
      >
        View on GitHub
      </a>
    </aside>
  );
}

function KpiCard({ label, value }) {
  return (
    <div style={styles.card}>
      <div style={styles.kpiLabel}>{label}</div>
      <p style={styles.kpiValue}>{value}</p>
    </div>
  );
}

function LanguageBreakdown({ languageStats }) {
  return (
    <section style={styles.card}>
      <h3 style={styles.sectionTitle}>Language Breakdown</h3>
      {languageStats.length === 0 ? (
        <p style={{ margin: 0, fontSize: "13px", color: "#8b949e" }}>
          No language data available for this account.
        </p>
      ) : (
        languageStats.map((lang) => (
          <div key={lang.name} style={styles.barRow}>
            <div style={styles.barLabelRow}>
              <span>{lang.name}</span>
              <span style={{ color: "#8b949e" }}>
                {lang.count} {lang.count === 1 ? "repo" : "repos"} ({lang.pct}%)
              </span>
            </div>
            <div style={styles.barTrack}>
              <div
                style={{
                  width: `${lang.pct}%`,
                  height: "100%",
                  backgroundColor: lang.color,
                  borderRadius: "4px",
                }}
              />
            </div>
          </div>
        ))
      )}
    </section>
  );
}

function RepoTable({
  repos,
  totalCount,
  languages,
  repoFilter,
  setRepoFilter,
  selectedLang,
  setSelectedLang,
  sortBy,
  setSortBy,
}) {
  return (
    <section style={styles.card}>
      <div style={styles.tableHeaderRow}>
        <h3 style={{ ...styles.sectionTitle, margin: 0 }}>
          Repositories
          <span style={styles.countTag}>
            ({repos.length} of {totalCount})
          </span>
        </h3>

        <div style={styles.controlsRow}>
          <input
            type="text"
            placeholder="Filter repositories..."
            value={repoFilter}
            onChange={(e) => setRepoFilter(e.target.value)}
            style={{ ...styles.input, minWidth: "180px", padding: "7px 10px" }}
          />
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            style={styles.select}
          >
            <option value="All">All Languages</option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.select}
          >
            <option value="updated">Sort: Recently Updated</option>
            <option value="stars">Sort: Most Stars</option>
            <option value="forks">Sort: Most Forks</option>
            <option value="name">Sort: Name (A–Z)</option>
          </select>
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Repository</th>
              <th style={styles.th}>Language</th>
              <th style={styles.th}>Stars</th>
              <th style={styles.th}>Forks</th>
              <th style={styles.th}>Updated</th>
            </tr>
          </thead>
          <tbody>
            {repos.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ ...styles.td, color: "#8b949e" }}>
                  No repositories match your current filter.
                </td>
              </tr>
            ) : (
              repos.map((repo) => (
                <tr key={repo.id}>
                  <td style={styles.td}>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      style={styles.repoLink}
                    >
                      {repo.name}
                    </a>
                    {repo.description && (
                      <p style={styles.repoDesc}>{repo.description}</p>
                    )}
                  </td>
                  <td style={styles.td}>
                    {repo.language ? (
                      <span style={styles.langBadge}>
                        <span
                          style={{
                            ...styles.dot,
                            backgroundColor:
                              LANGUAGE_COLORS[repo.language] || "#58a6ff",
                          }}
                        />
                        {repo.language}
                      </span>
                    ) : (
                      <span style={{ color: "#8b949e" }}>—</span>
                    )}
                  </td>
                  <td style={styles.td}>{repo.stargazers_count}</td>
                  <td style={styles.td}>{repo.forks_count}</td>
                  <td
                    style={{
                      ...styles.td,
                      color: "#8b949e",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {new Date(repo.updated_at).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function App() {
  const [username, setUsername] = useState("furry-gif");
  const [searchInput, setSearchInput] = useState("furry-gif");
  const [repoFilter, setRepoFilter] = useState("");
  const [selectedLang, setSelectedLang] = useState("All");
  const [sortBy, setSortBy] = useState("updated");
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isCompact, setIsCompact] = useState(
    typeof window !== "undefined" ? window.innerWidth < 860 : false
  );

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.backgroundColor = "#0d1117";
    document.body.style.color = "#c9d1d9";
    document.title = "GitHub Dashboard";

    const handleResize = () => setIsCompact(window.innerWidth < 860);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let ignore = false;

    async function fetchGitHubData() {
      setLoading(true);
      setError("");

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              username
            )}/repos?per_page=100&sort=updated`
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(
            userRes.status === 404
              ? `GitHub user "${username}" not found.`
              : `GitHub API error (${userRes.status}). If this is 403, you may have hit the hourly rate limit.`
          );
        }

        const userData = await userRes.json();
        const reposData = reposRes.ok ? await reposRes.json() : [];

        if (!ignore) {
          setProfile(userData);
          setRepos(Array.isArray(reposData) ? reposData : []);
          setRepoFilter("");
          setSelectedLang("All");
          setSortBy("updated");
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to fetch GitHub data.");
          setProfile(null);
          setRepos([]);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchGitHubData();
    return () => {
      ignore = true;
    };
  }, [username]);

  const handleSearch = (e) => {
    e.preventDefault();
    const cleaned = searchInput.trim();
    if (cleaned) setUsername(cleaned);
  };

  const totalStars = useMemo(
    () => repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    [repos]
  );

  const allLanguages = useMemo(() => {
    const unique = new Set();
    repos.forEach((repo) => {
      if (repo.language) unique.add(repo.language);
    });
    return Array.from(unique).sort();
  }, [repos]);

  const languageStats = useMemo(() => {
    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const totalWithLang = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        pct: totalWithLang ? Math.round((count / totalWithLang) * 100) : 0,
        color: LANGUAGE_COLORS[name] || "#58a6ff",
      }));
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = repoFilter.trim().toLowerCase();
    return repos
      .filter((repo) => {
        const matchesLang =
          selectedLang === "All" || repo.language === selectedLang;
        const matchesQuery =
          !q ||
          repo.name.toLowerCase().includes(q) ||
          (repo.description && repo.description.toLowerCase().includes(q)) ||
          (repo.language && repo.language.toLowerCase().includes(q));
        return matchesLang && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "stars") return b.stargazers_count - a.stargazers_count;
        if (sortBy === "forks") return b.forks_count - a.forks_count;
        if (sortBy === "name") return a.name.localeCompare(b.name);
        return new Date(b.updated_at) - new Date(a.updated_at);
      });
  }, [repos, repoFilter, selectedLang, sortBy]);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.brandWrap}>
            <h1 style={styles.brand}>GitHub Dashboard</h1>
            <p style={styles.subtitle}>
              Live profile and repository viewer built with React
            </p>
          </div>

          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              type="text"
              placeholder="Enter GitHub username..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>
              Search
            </button>
          </form>
        </header>

        {error && <div style={styles.errorBox}>{error}</div>}

        {loading ? (
          <div style={styles.statusText}>Loading live GitHub data...</div>
        ) : profile ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isCompact ? "1fr" : "290px 1fr",
              gap: "24px",
              alignItems: "start",
            }}
          >
            <ProfileSidebar profile={profile} />

            <main style={styles.mainCol}>
              <section style={styles.kpiGrid}>
                <KpiCard label="Public Repos" value={profile.public_repos} />
                <KpiCard label="Followers" value={profile.followers} />
                <KpiCard label="Following" value={profile.following} />
                <KpiCard label="Total Stars" value={totalStars} />
              </section>

              <LanguageBreakdown languageStats={languageStats} />

              <RepoTable
                repos={filteredRepos}
                totalCount={repos.length}
                languages={allLanguages}
                repoFilter={repoFilter}
                setRepoFilter={setRepoFilter}
                selectedLang={selectedLang}
                setSelectedLang={setSelectedLang}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </main>
          </div>
        ) : null}
      </div>
    </div>
  );
}