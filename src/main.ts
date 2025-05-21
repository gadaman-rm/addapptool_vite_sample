import './style.scss'
const gallery = document.getElementById('gallery') as HTMLDivElement;
const loading = document.getElementById('loading') as HTMLDivElement;

const TOTAL_SVGS = 1000; // Total number of SVGs to load
const BATCH_SIZE = 20; // Number of SVGs to load per batch
let loadedCount = 0;

// Function to generate placeholder SVG URLs (replace with your server URLs)
const getSvgUrl = (index: number): string => {
  return `/svgs/image${index}.svg`; // Example: Replace with actual server path
};

// Function to create an SVG container
const createSvgContainer = (index: number): HTMLDivElement => {
  const container = document.createElement('div');
  container.className = 'svg-container';

  const img = document.createElement('img');
  img.dataset.src = getSvgUrl(index);
  img.alt = `SVG ${index}`;

  container.appendChild(img);
  return container;
};

// Function to load SVG content
const loadSvg = (img: HTMLImageElement): void => {
  if (img.dataset.src) {
    img.src = img.dataset.src;
    img.classList.add('loaded');
    img.removeAttribute('data-src');
  }
};

// IntersectionObserver to lazy load SVGs
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target as HTMLImageElement;
      loadSvg(img);
      observer.unobserve(img);
    }
  });
}, { threshold: 0.1 });

// Function to load a batch of SVGs
const loadBatch = (): void => {
  if (loadedCount >= TOTAL_SVGS) {
    loading.classList.remove('visible');
    return;
  }

  loading.classList.add('visible');

  const fragment = document.createDocumentFragment();
  const end = Math.min(loadedCount + BATCH_SIZE, TOTAL_SVGS);

  for (let i = loadedCount; i < end; i++) {
    const container = createSvgContainer(i + 1);
    fragment.appendChild(container);
    const img = container.querySelector('img') as HTMLImageElement;
    observer.observe(img);
  }

  gallery.appendChild(fragment);
  loadedCount = end;

  loading.classList.remove('visible');
};

// Initial load
loadBatch();

// Scroll event to load more SVGs
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    loadBatch();
  }
});