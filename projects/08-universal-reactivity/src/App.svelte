<script lang="ts">
  import Navbar from "./components/Navbar.svelte";
  import { globalSession } from "./lib/session.svelte";

  let inputName = $state("");

  function handleLogin() {
    if (!inputName.trim()) return;
    // Mutating the state here automatically updates the Navbar component
    globalSession.login(
      inputName,
      inputName.toLowerCase() === "shivam" ? "admin" : "user",
    );
    inputName = "";
  }
</script>

<!-- Navbar is rendered at the top and will react to session changes -->
<Navbar />

<main>
  <h1>Phase: 3.8 Universal Reactivity</h1>
  <p>
    The state for the Navbar is being managed completely outside of `.svelte`
    files using a `.svelte.ts` class singleton.
  </p>

  {#if !globalSession.isAuthenticated}
    <div class="login-box">
      <h2>Simulate Login</h2>
      <input
        type="text"
        bind:value={inputName}
        placeholder="Enter your name..."
      />
      <button onclick={handleLogin}>Log In</button>
      <p class="hint">Hint: Log in as "Shivam" to get the admin role.</p>
    </div>
  {:else}
    <div class="dashboard">
      <h2>Dashboard Access Granted</h2>
      <p>
        Data from Rust backend would load here for <strong
          >{globalSession.username}</strong
        >.
      </p>
    </div>
  {/if}
</main>

<style>
  main {
    max-width: 600px;
    margin: 2rem auto;
    padding: 0 1rem;
    font-family: system-ui;
  }
  .login-box,
  .dashboard {
    border: 1px solid #e2e8f0;
    padding: 2rem;
    border-radius: 8px;
    margin-top: 2rem;
    background: #f8fafc;
  }
  input {
    padding: 0.5rem;
    width: 100%;
    max-width: 250px;
    margin-right: 0.5rem;
    border: 1px solid #cbd5e1;
    border-radius: 4px;
  }
  button {
    padding: 0.5rem 1rem;
    background: #10b981;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
  }
  .hint {
    font-size: 0.85rem;
    color: #64748b;
    margin-top: 1rem;
  }
</style>
