export class AppHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    private toggleTheme() {
        const html = document.documentElement;
        const isDark = html.classList.toggle('dark');
        html.style.colorScheme = isDark ? 'dark' : 'light';
        this.render();
    }

    private render() {
        if (!this.shadowRoot) return;

        const isDark = document.documentElement.classList.contains('dark');

        this.shadowRoot.innerHTML = `
            <style>
                header {
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1rem 2rem;
                    background-color: light-dark(rgba(248, 249, 250, 0.8), rgba(26, 26, 26, 0.8));
                    backdrop-filter: blur(12px) brightness(80%);
                    -webkit-backdrop-filter: blur(12px);
                    border-bottom: 1px solid light-dark(rgba(222, 226, 230, 0.5), rgba(51, 51, 51, 0.5));
                    transition: all 0.3s;
                }

                h1 {
                    margin: 0;
                    font-size: 1.5rem;
                }

                button {
                    padding: 0.5rem 1rem;
                    cursor: pointer;
                    border-radius: 8px;
                    border: 1px solid light-dark(#ccc, #444);
                    background: light-dark(white, #333);
                    color: light-dark(black, white);
                    font-weight: 500;
                    transition: all 0.2s;
                }

                button:hover {
                    background: light-dark(#f0f0f0, #444);
                    transform: translateY(-1px);
                }
            </style>
            <header>
                <h1>Web Components Demo</h1>
                <button id="theme-toggle">
                    ${isDark ? 'Light' : 'Dark'} Mode
                </button>
            </header>
        `;

        this.shadowRoot.querySelector('#theme-toggle')?.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
}

if (!customElements.get('app-header')) {
    customElements.define('app-header', AppHeader);
}
