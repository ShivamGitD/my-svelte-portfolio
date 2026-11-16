<script lang="ts">
  import type { Snippet } from "svelte";

  // 1. Strictly type the snippets expected from the parent
  interface Props {
    isOpen: boolean;
    header: Snippet;
    children: Snippet; // 'children' is the default snippet (content inside the tags)
    footer?: Snippet<[string]>; // Optional snippet that takes a string argument
    onClose: () => void;
  }

  let { isOpen, header, children, footer, onClose }: Props = $props();
</script>

{#if isOpen}
  <!-- svelte-ignore a11y_click_events_have_key_events -->
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <div class="backdrop" onclick={onClose}>
    <div class="modal" onclick={(e) => e.stopPropagation}>
      <header class="modal-header">
        <!-- 2. Render the required header snippet -->
        {@render header()}
        <button class="close-btn" onclick={onClose}>&times;</button>
      </header>

      <main class="modal-body">
        <!-- 3. Render the default children snippet -->
        {@render children()}
      </main>

      {#if footer}
        <footer class="modal-footer">
          <!-- 4. Render the optional footer snippet, passing the required argument -->
          {@render footer(new Date().toLocaleString())}
        </footer>
      {/if}
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
  }
  .modal {
    background: white;
    width: 100%;
    max-width: 500px;
    border-radius: 8px;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    overflow: hidden;
  }
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 1.5rem;
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
  }
  .close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #6b7280;
  }
  .modal-body {
    padding: 1.5rem;
  }
  .modal-footer {
    padding: 1rem 1.5rem;
    background: #f9fafb;
    border-top: 1px solid #e5e7eb;
    text-align: right;
  }
</style>
