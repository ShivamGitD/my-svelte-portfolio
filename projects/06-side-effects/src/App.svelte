<script lang="ts">
  // 1. Define strict types for our state
  type Theme = "light" | "dark";

  // Initialize state. We will hydrate this from localStorage in an effect.
  let theme = $state<Theme>("light");
  let timeSpent = $state<number>(0);
  let isTimerRunning = $state<boolean>(true);

  // 2. Effect: Synchronize state with LocalStorage and directly mutate the DOM
  $effect(() => {
    // This runs on mount, and whenever 'theme' changes
    localStorage.setItem("portfolio-theme", theme);

    // Direct DOM manipulation based on state
    if (theme === "dark") {
      document.body.style.backgroundColor = "#1a1a1a";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
    }
  });

  // 3. Effect: Set up an interval with a cleanup function
  $effect(() => {
    if (!isTimerRunning) return; // The effect tracks this boolean automatically

    const timerId = setInterval(() => {
      timeSpent += 1;
    }, 1000);

    // This cleanup function fires when isTimerRunning becomes false,
    // or if the component is destroyed.
    return () => {
      clearInterval(timerId);
    };
  });

  function toggleTheme(): void {
    theme = theme === "light" ? "dark" : "light";
  }
</script>

<main>
  <h1>Phase 3.6: Side Effects</h1>

  <section class="card">
    <h2>Theme Sync (LocalStorage)</h2>
    <p>Current Theme: <strong>{theme}</strong></p>
    <button onclick={toggleTheme}>
      Switch to {theme === "light" ? "Dark" : "Light"} Mode
    </button>
  </section>

  <section class="card">
    <h2>Timer with Cleanup</h2>
    <p>
      Time spent observing this component: <strong>{timeSpent} seconds</strong>
    </p>

    <button onclick={() => (isTimerRunning = !isTimerRunning)}>
      {isTimerRunning ? "Pause Timer" : "Resume Timer"}
    </button>
  </section>
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
    transition: color 0.3s;
  }
  .card {
    border: 1px solid #888;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    transition: border-color 0.3s;
  }
  button {
    padding: 0.5rem 1rem;
    cursor: pointer;
    border: 1px solid #888;
    border-radius: 4px;
    background: transparent;
    color: inherit;
    font-weight: bold;
  }
  button:hover {
    background: rgba(128, 128, 128, 0.2);
  }
</style>
