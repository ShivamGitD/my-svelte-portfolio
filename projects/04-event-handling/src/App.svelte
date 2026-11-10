<script lang="ts">
  import ActionPanel from "./components/ActionPanel.svelte";

  let customMessage = $state<string>("");
  let activityLog = $state<string[]>([]);

  // 1. Strictly typing a DOM Event
  function handleInput(
    event: Event & { currentTarget: HTMLInputElement },
  ): void {
    customMessage = event.currentTarget.value;
  }

  // 2. Handler matching the Child's onStart signature
  function handleModuleStart(module: string): void {
    const logEntry = `Started [${module}] at ${new Date().toLocaleTimeString()}`;
    activityLog.push(logEntry);
  }

  // 3. Handler matching the Child's onReset signature
  function handleModuleReset(): void {
    activityLog = [];
    customMessage = "";
  }
</script>

<main>
  <h1>Phase 3.4: Event Handling</h1>

  <section class="dom-events">
    <h2>1. Native DOM Events</h2>
    <label for="msgInput">Type a message:</label>
    <!-- Binding oninput to our typed DOM event handler -->
    <input
      id="msgInput"
      type="text"
      value={customMessage}
      oninput={handleInput}
      placeholder="Type here..."
    />
    <p>Current input: <strong>{customMessage}</strong></p>
  </section>

  <section class="component-events">
    <h2>2. Components Events (Callback Props)</h2>

    <ActionPanel
      moduleName="04-Event-Handling"
      onStart={handleModuleStart}
      onReset={handleModuleReset}
    />

    {#if activityLog.length > 0}
      <div class="log">
        <h3>Activity Log</h3>
        <ul>
          {#each activityLog as log}
            <li>{log}</li>
          {/each}
        </ul>
      </div>
    {/if}
  </section>
</main>

<style>
  main {
    max-width: 700px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  section {
    margin-bottom: 2.5rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #eee;
  }
  input {
    padding: 0.5rem;
    width: 100%;
    max-width: 300px;
    margin-top: 0.5rem;
  }
  .log {
    background: #f3f4f6;
    padding: 1rem;
    border-radius: 6px;
    margin-top: 1.5rem;
  }
  .log ul {
    margin: 0;
    padding-left: 1.5rem;
  }
</style>
