/**
 * Component Loader System
 * Tải và render các HTML components vào các vị trí được chỉ định
 */
class ComponentLoader {
    constructor() {
        this.baseUrl = '/api/component';
        this.loadedComponents = new Set();
        this.loadingComponents = new Map(); // Promise cache để tránh duplicate requests
    }

    /**
     * Load một component và render vào element chỉ định
     * @param {string} componentName - Tên component (không có .html)
     * @param {string} targetSelector - CSS selector của element target
     * @param {Object} options - Tùy chọn bổ sung
     */
    async loadComponent(componentName, targetSelector, options = {}) {
        try {
            console.log(`🔍 Loading component: ${componentName} into ${targetSelector}`);
            
            const targetElement = document.querySelector(targetSelector);
            if (!targetElement) {
                console.error(`❌ Target element not found: ${targetSelector}`);
                console.log('Available elements:', document.querySelectorAll('div[id*="container"]'));
                return false;
            }

            console.log(`✅ Target element found:`, targetElement);

            // Kiểm tra nếu đang load component này
            const cacheKey = componentName;
            if (this.loadingComponents.has(cacheKey)) {
                const html = await this.loadingComponents.get(cacheKey);
                this.renderComponent(html, targetElement, options);
                return true;
            }

            // Tạo promise cho việc load component
            const loadPromise = this.fetchComponent(componentName);
            this.loadingComponents.set(cacheKey, loadPromise);

            const html = await loadPromise;
            this.renderComponent(html, targetElement, options);
            
            this.loadedComponents.add(componentName);
            console.log(`✅ Component loaded: ${componentName}`);
            
            return true;
        } catch (error) {
            console.error(`❌ Error loading component ${componentName}:`, error);
            return false;
        }
    }

    /**
     * Load nhiều components cùng lúc
     * @param {Array} componentConfigs - Array of {name, target, options}
     */
    async loadComponents(componentConfigs) {
        const promises = componentConfigs.map(config => 
            this.loadComponent(config.name, config.target, config.options || {})
        );
        
        const results = await Promise.allSettled(promises);
        
        const successful = results.filter(r => r.status === 'fulfilled' && r.value).length;
        const failed = results.length - successful;
        
        console.log(`📦 Components loaded: ${successful}/${results.length} successful`);
        if (failed > 0) {
            console.warn(`⚠️ ${failed} components failed to load`);
        }
        
        return results;
    }

    /**
     * Fetch component HTML từ server
     * @param {string} componentName 
     */
    async fetchComponent(componentName) {
        const response = await fetch(`${this.baseUrl}/${componentName}`);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch component: ${response.status} ${response.statusText}`);
        }
        
        return await response.text();
    }

    /**
     * Render component HTML vào target element
     * @param {string} html 
     * @param {Element} targetElement 
     * @param {Object} options 
     */
    renderComponent(html, targetElement, options = {}) {
        const { 
            mode = 'replace', // 'replace', 'append', 'prepend'
            animate = false,
            className = ''
        } = options;

        // Tạo wrapper nếu cần
        let content = html;
        if (className) {
            content = `<div class="${className}">${html}</div>`;
        }

        // Render theo mode
        switch (mode) {
            case 'append':
                targetElement.insertAdjacentHTML('beforeend', content);
                break;
            case 'prepend':
                targetElement.insertAdjacentHTML('afterbegin', content);
                break;
            case 'replace':
            default:
                targetElement.innerHTML = content;
                break;
        }

        // Animation nếu được yêu cầu
        if (animate) {
            targetElement.style.opacity = '0';
            targetElement.style.transition = 'opacity 0.3s ease';
            requestAnimationFrame(() => {
                targetElement.style.opacity = '1';
            });
        }
    }

    /**
     * Kiểm tra component đã được load chưa
     * @param {string} componentName 
     */
    isLoaded(componentName) {
        return this.loadedComponents.has(componentName);
    }

    /**
     * Reload một component
     * @param {string} componentName 
     * @param {string} targetSelector 
     * @param {Object} options 
     */
    async reloadComponent(componentName, targetSelector, options = {}) {
        this.loadedComponents.delete(componentName);
        this.loadingComponents.delete(componentName);
        return await this.loadComponent(componentName, targetSelector, options);
    }

    /**
     * Clear cache
     */
    clearCache() {
        this.loadedComponents.clear();
        this.loadingComponents.clear();
        console.log('🧹 Component cache cleared');
    }

    /**
     * Load layout components (navbar, footer, etc.)
     * Shortcut cho các components layout thông dụng
     */
    async loadLayout(config = {}) {
        const defaultConfig = {
            navbar: { target: '#navbar-container', enabled: true },
            footer: { target: '#footer-container', enabled: true }
        };

        const finalConfig = { ...defaultConfig, ...config };
        const componentsToLoad = [];

        if (finalConfig.navbar?.enabled) {
            componentsToLoad.push({
                name: 'navbar',
                target: finalConfig.navbar.target,
                options: finalConfig.navbar.options || {}
            });
        }

        if (finalConfig.footer?.enabled) {
            componentsToLoad.push({
                name: 'footer',
                target: finalConfig.footer.target,
                options: finalConfig.footer.options || {}
            });
        }

        return await this.loadComponents(componentsToLoad);
    }
}

// Global instance
window.componentLoader = new ComponentLoader();

// Auto-load layout nếu có container
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Component Loader: DOM Content Loaded');
    
    const autoLoadLayout = document.body.dataset.autoLoadLayout;
    console.log('Auto-load layout setting:', autoLoadLayout);
    
    if (autoLoadLayout !== 'false') {
        // Kiểm tra containers
        const hasNavbar = document.querySelector('#navbar-container');
        const hasFooter = document.querySelector('#footer-container');
        
        console.log('Container check:', {
            navbar: !!hasNavbar,
            footer: !!hasFooter,
            navbarElement: hasNavbar,
            footerElement: hasFooter
        });
        
        if (hasNavbar || hasFooter) {
            console.log('🔄 Loading layout components...');
            
            // Tạo config đúng format
            const layoutConfig = {};
            
            if (hasNavbar) {
                layoutConfig.navbar = {
                    target: '#navbar-container',
                    enabled: true
                };
            }
            
            if (hasFooter) {
                layoutConfig.footer = {
                    target: '#footer-container',
                    enabled: true
                };
            }
            
            console.log('Layout config:', layoutConfig);
            
            window.componentLoader.loadLayout(layoutConfig).then(() => {
                console.log('✅ Layout loading completed');
            }).catch(error => {
                console.error('❌ Layout loading failed:', error);
            });
        } else {
            console.log('⚠️ No component containers found');
        }
    } else {
        console.log('ℹ️ Auto-load layout disabled');
    }
});

// Export cho module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComponentLoader;
}