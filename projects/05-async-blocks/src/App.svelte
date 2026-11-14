<script lang="ts">
  // 1. Interface defining the expected shape of our remote data
  interface Repository {
    id: number;
    name: string;
    description: string;
    stargazers_count: number;
  }

  // 2. Define the Promise tracker in state so we can re-trigger it
  let repoPromise = $state<Promise<Repository[]>>(fetchRepos("svelte"));

  // 3. Strongly typed async function fetching real data from GitHub
  async function fetchRepos(topic: string): Promise<Repository[]> {
    // Artificial delay to demonstrate the loading state clearly
    await new Promise((resolve) => setTimeout(resolve, 800));

    const response = await fetch(
      `https://api.github.com/search/repositories?q=${topic}&sort=stars&order=desc&per_page=3`,
    );

    if (!response.ok) {
      throw new Error(`GitHub API returned status: ${response.status}`);
    }

    const data = await response.json();
    return data.items; // Resolves as Repository[]
  }

  function loadRustRepos(): void {
    repoPromise = fetchRepos("rust");
  }

  function loadSvelteRepos(): void {
    repoPromise = fetchRepos("svelte");
  }
</script>

<main>
  <h1>Phase 3.5: Async Data Fetching</h1>

  <div class="controls">
    <button onclick={loadSvelteRepos}>Fetch Svelte Repos</button>
    <button onclick={loadRustRepos}>Fetch Rust Repos</button>
  </div>

  <div class="results">
    <!-- 4. The {#await} block managing the UI lifecycle -->
    {#await repoPromise}
      <div class="loading">
        <span class="spinner">⏳</span> Fetching repositories...
      </div>
    {:then repos}
      <!-- 'repos' is strictly inferred as Repository[] -->
      <ul class="repo-list">
        {#each repos as repo (repo.id)}
          <li class="repo-card">
            <h3>{repo.name}</h3>
            <p>{repo.description || "No description available."}</p>
            <span class="stars"
              >⭐ {repo.stargazers_count.toLocaleString()}</span
            >
          </li>
        {/each}
      </ul>
    {:catch error}
      <div class="error">
        <strong>Fetch Failed:</strong>
        {error.message}
      </div>
    {/await}
  </div>
</main>

<style>
  main {
    max-width: 650px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
  }
  button {
    padding: 0.5rem 1rem;
    background: #252525;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }
  button:hover {
    background: #444;
  }
  .results {
    min-height: 300px;
    border: 1px dashed #ccc;
    padding: 1.5rem;
    border-radius: 8px;
  }
  .loading {
    color: #666;
    font-style: italic;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .spinner {
    animation: spin 2s linear infinite;
  }
  .error {
    background: #fee2e2;
    color: #991b1b;
    padding: 1rem;
    border-radius: 6px;
  }
  .repo-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .repo-card {
    border: 1px solid #e5e7eb;
    padding: 1rem;
    border-radius: 6px;
  }
  .repo-card h3 {
    margin: 0 0 0.5rem 0;
    color: #2563eb;
  }
  .repo-card p {
    margin: 0 0 1rem 0;
    color: #4b5563;
    font-size: 0.9rem;
  }
  .stars {
    font-weight: bold;
    background: #fef08a;
    color: #854d0e;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
  }

  @keyframes spin {
    100% {
      transform: rotate(360deg);
    }
  }
</style>
