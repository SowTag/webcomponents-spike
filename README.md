# Web Components - Spike

This spike demonstrates the usage of [Web Components](https://developer.mozilla.org/en-US/docs/Web/API/Web_components) which allow creating reusable custom HTML elements with their functionality and styles encapsulated. Web Components keep a separate "shadow DOM" separate from the main DOM that ensures proper encapsulation and prevents interference from external styles.

The main page showcases a grid layout that showcases different product cards. The column number is entirely dynamic, that is, there will be as many columns as possible to fill the available space.

The purpose of this spike is to showcase using Web Components to encapsulate reusable components, like the product card:

```javascript
export class ProductCard extends HTMLElement {
    private _product?: Product;

    private handleClick = () => {
        if (this._product?.link) {
            window.location.href = this._product.link;
        }
    };

    private handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.handleClick();
        }
    };

    set product(value: Product) {
        this._product = value;

        if (this.isConnected) {
            this.render();
        }
    }

    get product(): Product | undefined {
        return this._product;
    }

    connectedCallback() {
        this.classList.add(
            'group', 'border', 'border-gray-200', 'dark:border-gray-700', 'rounded-xl', 'bg-white', 'dark:bg-gray-800', 'transition-all', 'shadow-sm', 'hover:shadow-xl', 'cursor-pointer', 'flex', 'flex-col', 'overflow-hidden', 'h-full');

        this.addEventListener('click', this.handleClick);
        this.addEventListener('keydown', this.handleKeyDown);

        if (this._product) {
            this.render();
        }
    }

    disconnectedCallback() {
        this.removeEventListener('click', this.handleClick);
        this.removeEventListener('keydown', this.handleKeyDown);
    }

    private render() {
        if (!this._product) return;

        const { name, description, image } = this._product;

        this.replaceChildren();

        const img = document.createElement('img');
        img.src = image;
        img.alt = name;
        img.className = 'w-full h-48 object-cover';

        const container = document.createElement('div');
        container.className = 'p-5 flex flex-col flex-grow';

        const title = document.createElement('h3');
        title.className =
            'text-lg font-bold mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors';
        title.textContent = name;

        const desc = document.createElement('p');
        desc.className =
            'text-gray-600 dark:text-gray-400 text-sm leading-relaxed';
        desc.textContent = description;

        container.append(title, desc);
        this.append(img, container);
    }
}
```

## Screenshots

Main page layout

![](./docs/assets/full-page.png)

Small size layout

![](./docs/assets/small-size.png)