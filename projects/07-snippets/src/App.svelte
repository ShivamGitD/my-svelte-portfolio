<script lang="ts">
  import Modal from "./components/Modal.svelte";

  let isModalOpen = $state(false);
</script>

<!-- 1. Define a snippet to pass as the header -->
{#snippet customHeader()}
  <h2 style="margin: 0; font-size: 1.25rem; color: #111827;">
    System Configuration
  </h2>
{/snippet}

<!-- 2. Define a snippet to pass as the footer, accepting the timestamp argument -->
{#snippet customFooter(timestamp: string)}
  <div
    style="display: flex; justify-content: space-between; align-items: center; width: 100%;"
  >
    <span style="font-size: 0.875rem; color: #6b7280;"
      >Last checked: {timestamp}</span
    >
    <button class="btn-primary" onclick={() => (isModalOpen = false)}
      >Acknowledge</button
    >
  </div>
{/snippet}

<main>
  <h1>Phase 3.7: Snippets & @render</h1>

  <p>Snippets replace slots, allowing passing UI blocks as typed props.</p>

  <button class="btn-primary" onclick={() => (isModalOpen = true)}>
    Open Configuration Modal
  </button>

  <!-- 3. Pass snippets as props. The content between the tags automatically becomes the 'children' snippet -->
  <Modal
    isOpen={isModalOpen}
    onClose={() => (isModalOpen = false)}
    header={customHeader}
    footer={customFooter}
  >
    <p>
      This paragraph is passed implicitly as the <code>children</code> snippet.
    </p>
    <ul>
      <li>TypeScript Integration: <strong>Active</strong></li>
      <li>Rust Backend Status: <strong>Pending Phase 4</strong></li>
    </ul>
  </Modal>
</main>

<style>
  main {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: system-ui;
  }
  .btn-primary {
    padding: 0.5rem 1rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
  }
  .btn-primary:hover {
    background: #1d4ed8;
  }
</style>
