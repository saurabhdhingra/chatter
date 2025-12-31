<script lang="ts">
  import ShampooCarousel from '$lib/components/ShampooCarousel.svelte';
  import ChatWidget from '$lib/components/ChatWidget.svelte';
</script>

<svelte:head>
  <title>Spur - Premium Hair Care</title>
</svelte:head>

<main class="container">
  <header class="header">
    <h1>Spur Essentials</h1>
    <p>Premium care for your hair, powered by nature.</p>
  </header>

  <ShampooCarousel />

  <section class="about">
    <h2>Why Spur?</h2>
    <div class="grid">
      <div class="card">
        <h3>Natural Ingredients</h3>
        <p>We source only the finest botanicals for our formulas.</p>
      </div>
      <div class="card">
        <h3>Eco-Friendly</h3>
        <p>100% recyclable packaging and sustainable sourcing.</p>
      </div>
      <div class="card">
        <h3>Fast Shipping</h3>
        <p>Free delivery on orders over $50 across the globe.</p>
      </div>
    </div>
  </section>

  <ChatWidget />
</main>

<style>
  .about {
    margin-top: 6rem;
    padding: 4rem 0;
    border-top: 1px solid #e2e8f0;
  }
  .about h2 {
    text-align: center;
    margin-bottom: 3rem;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }
  .card {
    background: white;
    padding: 2rem;
    border-radius: var(--radius);
    box-shadow: var(--shadow);
    text-align: center;
  }
  .card h3 {
    margin-bottom: 1rem;
    color: var(--primary);
  }
  .card p {
    color: var(--text-muted);
  }
</style>
