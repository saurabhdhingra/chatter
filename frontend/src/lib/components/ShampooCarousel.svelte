<script lang="ts">
  let products = [
    { id: 1, name: "Eucalyptus Mint Revive", price: "$24.00", image: "/shampoo_product_1.png", desc: "Organic herbal cleanse for a refreshed scalp." },
    { id: 2, name: "Midnight Silk Charcoal", price: "$28.00", image: "/shampoo_product_2.png", desc: "Strengthening formula with bamboo charcoal." },
    { id: 3, name: "Coconut Argan Glow", price: "$22.00", image: "/shampoo_product_3.png", desc: "Deep hydration for silky, smooth hair." },
    { id: 4, name: "Lemon Bergamot Zing", price: "$19.00", image: "/shampoo_product_4.png", desc: "Citrus boost for fine hair." }
  ];

  let scrollContainer: HTMLDivElement;

  // scrolls the carousal left or right
  function scroll(direction: 'left' | 'right') {
    const amount = 340;
    scrollContainer.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  }
</script>

<div class="carousel-section">
  <div class="carousel-header">
    <h2>Our Premium Collection</h2>
    <div class="controls">
      <button onclick={() => scroll('left')}>←</button>
      <button onclick={() => scroll('right')}>→</button>
    </div>
  </div>

  <div class="carousel-viewport" bind:this={scrollContainer}>
    {#each products as product}
      <div class="product-card">
        <div class="image-wrapper">
          <img src={product.image} alt={product.name} />
        </div>
        <div class="product-info">
          <h3>{product.name}</h3>
          <p class="desc">{product.desc}</p>
          <div class="footer">
            <span class="price">{product.price}</span>
            <button class="add-btn">Add to Bag</button>
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  .carousel-section {
    margin: 2rem 0;
  }
  .carousel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  .controls button {
    background: white;
    border: 1px solid #e2e8f0;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    margin-left: 0.5rem;
    transition: all 0.2s;
  }
  .controls button:hover {
    background: #f1f5f9;
    border-color: #cbd5e1;
  }
  .carousel-viewport {
    display: flex;
    gap: 1.5rem;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    padding: 1rem 2rem;
    margin: 0 -2rem;
    scrollbar-width: none;
    mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
  }
  .carousel-viewport::-webkit-scrollbar {
    display: none;
  }
  .product-card {
    flex: 0 0 320px;
    background: white;
    border-radius: var(--radius);
    overflow: hidden;
    box-shadow: var(--shadow);
    scroll-snap-align: start;
    transition: transform 0.3s ease;
  }
  .product-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
  }
  .image-wrapper {
    height: 300px;
    background: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .image-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .product-info {
    padding: 1.5rem;
  }
  .product-info h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }
  .desc {
    color: var(--text-muted);
    font-size: 0.9rem;
    margin-bottom: 1.5rem;
    height: 2.7rem;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .price {
    font-weight: 700;
    font-size: 1.1rem;
    color: var(--primary);
  }
  .add-btn {
    background: #0f172a;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
  }
</style>
