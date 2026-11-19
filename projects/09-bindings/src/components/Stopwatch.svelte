<script lang="ts">
  let seconds = $state<number>(0);
  let isRunning = $state<boolean>(false);

  // Manage the timer lifecycle safely with $effect
  $effect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      seconds += 1;
    }, 1000);

    return () => clearInterval(interval);
  });

  // Exporting functions makes them callabele by a parent using bind:this
  export function start(): void {
    isRunning = true;
  }

  export function stop(): void {
    isRunning = false;
  }

  export function reset(): void {
    isRunning = false;
    seconds = 0;
  }
</script>

<div class="stopwatch">
  <span class="time">{seconds}</span>
  <span class="status">{isRunning ? "🟢 Running" : "⏸️ Paused"}</span>
</div>

<style>
  .stopwatch {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.5rem;
    background: #1e293b;
    color: white;
    border-radius: 8px;
    margin: 1rem 0;
  }
  .time {
    font-size: 2rem;
    font-weight: bold;
    font-family: monospace;
  }
  .status {
    font-size: 0.9rem;
    color: #cbd5e1;
  }
</style>
