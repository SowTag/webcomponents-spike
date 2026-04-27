import type { Product } from "./components/ProductCard";
import "./components/ProductCard";
import "./components/AppHeader";
import "./style.css";

// Generate 200 fake products
const products: Product[] = Array.from({ length: 200 }, (_, i) => ({
    name: `Web Components Product #${i + 1}`,
    description: `This is a detailed description for product #${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`,
    link: 'https://developer.mozilla.org/en-US/docs/Web/Web_Components',
    image: `https://picsum.photos/seed/${i + 1}/400/300`
}));

const app = document.querySelector("#app");

if (app) {
    app.innerHTML = `
        <app-header></app-header>
        <main class="min-h-screen">
            <div class="p-8">
                <div id="product-grid" class="product-grid"></div>
            </div>
        </main>
    `;

    const grid = app.querySelector("#product-grid");
    if (grid) {
        products.forEach(product => {
            const el = document.createElement("product-card");
            el.product = product;
            grid.appendChild(el);
        });
    }
}
