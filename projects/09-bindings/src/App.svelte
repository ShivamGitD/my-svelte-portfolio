<script lang="ts">
  import Stopwatch from "./components/Stopwatch.svelte";

  // 1. DOM Element Reference
  let searchInput = $state<HTMLInputElement>();

  // 2. Child Component Instance Reference
  let stopwatchRef = $state<ReturnType<typeof Stopwatch>>();

  function focusAndSelect(): void {
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
  }
</script>

<main>
  <h1>Phase 3.9: DOM & Component Bindings</h1>

  <section class="card">
    <h2>1. Native DOM Binding</h2>
    <div class="row">
      <input
        type="text"
        bind:this={searchInput}
        value="Svelte 5 + TypeScript"
      />
      <button onclick={focusAndSelect}>Focus & Select</button>
    </div>
  </section>

  <section class="card">
    <h2>2. Component Instance Binding</h2>
    <p>
      Controlling the child component's internal state remotely from the parent:
    </p>

    <!-- Bind the child instance to stopwatchRef -->
    <Stopwatch bind:this={stopwatchRef} />

    <div class="row">
      <button class="start" onclick={() => stopwatchRef?.start()}>Start</button>
      <button class="stop" onclick={() => stopwatchRef?.stop()}>Stop</button>
      <button class="reset" onclick={() => stopwatchRef?.reset()}>Reset</button>
    </div>
  </section>
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .card {
    border: 1px solid #cbd5e1;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }
  .row {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
  }
  input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #94a3b8;
    border-radius: 4px;
  }
  button {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    background: #2563eb;
    color: white;
  }
  button.start {
    background: #10b981;
  }
  button.stop {
    background: #f59e0b;
  }
  button.reset {
    background: #ef4444;
  }
</style>
