<script lang="ts">
  interface Developer {
    id: number;
    name: string;
    skills: string[];
    isAvailable: boolean;
  }

  let devs = $state<Developer[]>([
    {
      id: 1,
      name: "Shivam",
      skills: ["TypeScript", "Rust", "Svelte"],
      isAvailable: true,
    },
  ]);

  devs.push({
    id: 2,
    name: "Storm",
    skills: ["Gamer", "Blogger"],
    isAvailable: false,
  });

  // Track inputs by developer ID instead of a single shared string
  let newSkills = $state<Record<number, string>>({});

  function addSkill(devId: number): void {
    const skill = newSkills[devId];

    if (!skill || !skill.trim()) return;

    const dev: Developer | undefined = devs.find((d) => d.id === devId);

    if (dev) {
      dev.skills.push(skill);
      newSkills[devId] = ""; // Reset Input
    }
  }
</script>

<main>
  <h1>Developer Roster</h1>

  {#each devs as dev (dev.id)}
    <article class="card">
      <h2>{dev.name} {dev.isAvailable ? "🟢" : "🔴"}</h2>

      <ul>
        {#each dev.skills as skill}
          <li>{skill}</li>
        {/each}
      </ul>

      <div class="actions">
        <!-- Two-way binding with $state variables -->
        <input
          type="text"
          bind:value={newSkills[dev.id]}
          placeholder="New TS/Svelte skill..."
        />
        <button onclick={() => addSkill(dev.id)}> Add Skill </button>
      </div>
    </article>
  {/each}
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .card {
    border: 1px solid #ccc;
    padding: 1rem;
    border-radius: 8px;
  }
  .actions {
    margin-top: 1rem;
    display: flex;
    gap: 0.5rem;
  }
</style>
