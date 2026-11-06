<script lang="ts">
  // 1. Core Interface
  interface Ticket {
    id: string;
    issue: string;
    severity: "low" | "medium" | "high";
    isResolved: boolean;
  }

  // 2. Base State
  let tickets = $state<Ticket[]>([
    {
      id: "T-01",
      issue: "Navigation bug",
      severity: "medium",
      isResolved: false,
    },
    { id: "T-02", issue: "Server crash", severity: "high", isResolved: false },
    { id: "T-03", issue: "Typo in footer", severity: "low", isResolved: true },
  ]);

  let filterMode = $state<"all" | "open" | "resolved">("all");

  // 3. Derived State: Recalculates automatically when `tickets` or `filterMode` changes
  let filteredTickets: Ticket[] = $derived.by(() => {
    if (filterMode === "open") return tickets.filter((t) => !t.isResolved);
    if (filterMode === "resolved") return tickets.filter((t) => t.isResolved);
    return tickets;
  });

  // 4. Derived Primitive: Calculates total high-severity open tickets
  let criticalCount: number = $derived(
    tickets.filter((t) => t.severity === "high" && !t.isResolved).length,
  );

  function toggleResolution(id: string): void {
    const ticket = tickets.find((t) => t.id === id);
    if (ticket) ticket.isResolved = !ticket.isResolved;
  }
</script>

<main>
  <h1>Issue Tracker</h1>

  <div class="stats">
    <p>Critical Open Tickets: <strong>{criticalCount}</strong></p>
  </div>

  <div class="filters">
    <button
      onclick={() => (filterMode = "all")}
      class:active={filterMode === "all"}>All</button
    >
    <button
      onclick={() => (filterMode = "open")}
      class:active={filterMode === "open"}>Open</button
    >
    <button
      onclick={() => (filterMode = "resolved")}
      class:active={filterMode === "resolved"}>Resolved</button
    >
  </div>

  <div class="ticket-list">
    {#each filteredTickets as ticket (ticket.id)}
      <article class="ticket {ticket.severity}">
        <h3>[{ticket.id}] {ticket.issue}</h3>
        <p>Status: {ticket.isResolved ? "✅ Resolved" : "❌ Open"}</p>
        <button onclick={() => toggleResolution(ticket.id)}>
          {ticket.isResolved ? "Reopen" : "Mark Resolved"}
        </button>
      </article>
    {/each}
  </div>
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .stats {
    background: #fee2e2;
    color: #991b1b;
    padding: 0.75rem;
    border-radius: 6px;
    margin-bottom: 1rem;
  }
  .filters {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }
  .filters button {
    padding: 0.5rem 1rem;
    cursor: pointer;
    border: 1px solid #ccc;
    background: white;
  }
  .filters button.active {
    background: #2563eb;
    color: white;
    border-color: #2563eb;
  }
  .ticket {
    border: 1px solid #e5e7eb;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }
  .ticket.high {
    border-left: 4px solid #ef4444;
  }
  .ticket.medium {
    border-left: 4px solid #f59e0b;
  }
  .ticket.low {
    border-left: 4px solid #3b82f6;
  }
</style>
