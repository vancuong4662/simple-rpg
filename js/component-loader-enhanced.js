/**
 * Enhanced Component Loader System for Simple Fantasy RPG
 * Tải và render các HTML components với hỗ trợ game-specific features
 */
class ComponentLoader {
    constructor() {
        // Thay đổi base URL để phù hợp với cấu trúc file local
        this.baseUrl = 'components';
        this.loadedComponents = new Set();
        this.loadingComponents = new Map();
        this.componentData = new Map(); // Lưu trữ data cho components
    }

    /**
     * Load một component và render vào element chỉ định
     * @param {string} componentName - Tên component (không có .html)
     * @param {string} targetSelector - CSS selector của element target
     * @param {Object} options - Tùy chọn bổ sung
     * @param {Object} data - Data để inject vào component
     */
    async loadComponent(componentName, targetSelector, options = {}, data = {}) {
        try {
            console.log(`🔍 Loading component: ${componentName} into ${targetSelector}`);
            
            const targetElement = document.querySelector(targetSelector);
            if (!targetElement) {
                console.error(`❌ Target element not found: ${targetSelector}`);
                return false;
            }

            // Kiểm tra nếu đang load component này
            const cacheKey = componentName;
            if (this.loadingComponents.has(cacheKey)) {
                const html = await this.loadingComponents.get(cacheKey);
                this.renderComponent(html, targetElement, options, data);
                return true;
            }

            // Tạo promise cho việc load component
            const loadPromise = this.fetchComponent(componentName);
            this.loadingComponents.set(cacheKey, loadPromise);

            const html = await loadPromise;
            this.renderComponent(html, targetElement, options, data);
            
            this.loadedComponents.add(componentName);
            this.componentData.set(componentName, data);
            console.log(`✅ Component loaded: ${componentName}`);
            
            return true;
        } catch (error) {
            console.error(`❌ Error loading component ${componentName}:`, error);
            // Fallback cho development - load từ templates folder
            return await this.loadComponentFallback(componentName, targetSelector, options, data);
        }
    }

    /**
     * Fallback method để load từ templates folder cho development
     */
    async loadComponentFallback(componentName, targetSelector, options = {}, data = {}) {
        try {
            const response = await fetch(`templates/${componentName}.html`);
            if (response.ok) {
                const html = await response.text();
                const targetElement = document.querySelector(targetSelector);
                if (targetElement) {
                    this.renderComponent(html, targetElement, options, data);
                    this.loadedComponents.add(componentName);
                    return true;
                }
            }
        } catch (error) {
            console.warn(`⚠️ Fallback failed for ${componentName}:`, error.message);
        }
        return false;
    }

    /**
     * Load nhiều components cùng lúc với loading indicator
     */
    async loadComponents(componentConfigs, showLoading = true) {
        if (showLoading) {
            openModalWait("Đang tải components...");
        }

        const promises = componentConfigs.map(config => 
            this.loadComponent(config.name, config.target, config.options || {}, config.data || {})
        );
        
        const results = await Promise.allSettled(promises);
        
        if (showLoading) {
            closeModal();
        }

        const successful = results.filter(r => r.status === 'fulfilled' && r.value).length;
        const failed = results.length - successful;
        
        console.log(`📦 Components loaded: ${successful}/${results.length} successful`);
        
        if (failed > 0) {
            console.warn(`⚠️ ${failed} components failed to load`);
            showToast("Cảnh báo", `${failed} components không tải được`, "warning");
        } else if (successful > 0) {
            showToast("Thành công", "Tất cả components đã tải xong", "success", 2000);
        }
        
        return results;
    }

    /**
     * Fetch component HTML (hỗ trợ cả server và local files)
     */
    async fetchComponent(componentName) {
        // Thử load từ server trước
        try {
            const response = await fetch(`${this.baseUrl}/${componentName}.html`);
            if (response.ok) {
                return await response.text();
            }
        } catch (error) {
            // Nếu server không có, thử load local file
            console.log(`Server unavailable, trying local file for ${componentName}`);
        }

        // Fallback to local file
        const response = await fetch(`components/${componentName}.html`);
        if (!response.ok) {
            throw new Error(`Component not found: ${componentName}`);
        }
        
        return await response.text();
    }

    /**
     * Enhanced render với data injection và game-specific features
     */
    renderComponent(html, targetElement, options = {}, data = {}) {
        const { 
            mode = 'replace',
            animate = true,
            className = '',
            processData = true
        } = options;

        let content = html;

        // Process data injection cho game components
        if (processData && Object.keys(data).length > 0) {
            content = this.processTemplate(html, data);
        }

        // Wrapper class
        if (className) {
            content = `<div class="${className}">${content}</div>`;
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

        // Enhanced animation với W3.CSS classes
        if (animate) {
            const newElements = targetElement.querySelectorAll(':scope > *:last-child');
            newElements.forEach(el => {
                el.classList.add('w3-animate-opacity');
            });
        }

        // Dispatch custom event cho game logic
        targetElement.dispatchEvent(new CustomEvent('componentLoaded', {
            detail: { componentName: options.componentName, data }
        }));
    }

    /**
     * Simple template processing cho data injection
     */
    processTemplate(html, data) {
        let processed = html;
        
        // Replace {{variable}} với data values
        Object.keys(data).forEach(key => {
            const regex = new RegExp(`{{${key}}}`, 'g');
            processed = processed.replace(regex, data[key]);
        });

        // Process arrays {{#items}} ... {{/items}}
        const arrayRegex = /{{#(\w+)}}([\s\S]*?){{\/\1}}/g;
        processed = processed.replace(arrayRegex, (match, arrayName, template) => {
            const array = data[arrayName];
            if (Array.isArray(array)) {
                return array.map(item => this.processTemplate(template, item)).join('');
            }
            return '';
        });

        return processed;
    }

    /**
     * Load game-specific components với enhanced error handling
     */
    async loadGameComponent(type, targetSelector, gameData = {}) {
        const componentMap = {
            'character-card': 'character-card',
            'inventory-slot': 'inventory-slot', 
            'battle-ui': 'battle-interface',
            'stats-panel': 'stats-panel',
            'quest-item': 'quest-item'
        };

        const componentName = componentMap[type];
        if (!componentName) {
            console.error(`❌ Unknown game component type: ${type}`);
            return false;
        }

        return await this.loadComponent(componentName, targetSelector, {
            animate: true,
            className: `game-component ${type}`,
            componentName: componentName
        }, gameData);
    }

    /**
     * Enhanced layout loading với game-specific components
     */
    async loadGameLayout(config = {}) {
        const defaultConfig = {
            navbar: { target: '#navbar-container', enabled: true },
            sidebar: { target: '#sidebar-container', enabled: false },
            footer: { target: '#footer-container', enabled: true },
            gameHUD: { target: '#game-hud', enabled: false }
        };

        const finalConfig = { ...defaultConfig, ...config };
        const componentsToLoad = [];

        Object.entries(finalConfig).forEach(([key, settings]) => {
            if (settings?.enabled && settings?.target) {
                componentsToLoad.push({
                    name: key,
                    target: settings.target,
                    options: settings.options || { animate: true },
                    data: settings.data || {}
                });
            }
        });

        return await this.loadComponents(componentsToLoad);
    }

    /**
     * Update component data và re-render nếu cần
     */
    async updateComponentData(componentName, newData, targetSelector = null) {
        if (!this.isLoaded(componentName)) {
            console.warn(`⚠️ Component ${componentName} not loaded yet`);
            return false;
        }

        this.componentData.set(componentName, { ...this.componentData.get(componentName), ...newData });
        
        if (targetSelector) {
            return await this.reloadComponent(componentName, targetSelector);
        }
        
        return true;
    }

    /**
     * Get component data
     */
    getComponentData(componentName) {
        return this.componentData.get(componentName) || {};
    }

    /**
     * Enhanced cache management
     */
    clearCache(componentName = null) {
        if (componentName) {
            this.loadedComponents.delete(componentName);
            this.loadingComponents.delete(componentName);
            this.componentData.delete(componentName);
            console.log(`🧹 Cache cleared for: ${componentName}`);
        } else {
            this.loadedComponents.clear();
            this.loadingComponents.clear();
            this.componentData.clear();
            console.log('🧹 All component cache cleared');
        }
    }

    /**
     * Reload component với updated options
     */
    async reloadComponent(componentName, targetSelector, options = {}) {
        const oldData = this.getComponentData(componentName);
        this.clearCache(componentName);
        
        return await this.loadComponent(componentName, targetSelector, {
            animate: true,
            ...options
        }, oldData);
    }

    /**
     * Check component status
     */
    isLoaded(componentName) {
        return this.loadedComponents.has(componentName);
    }

    isLoading(componentName) {
        return this.loadingComponents.has(componentName);
    }
}

// Global instance
window.componentLoader = new ComponentLoader();

// Enhanced DOM ready event với game-specific auto-loading
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Enhanced Component Loader: DOM Ready');
    
    const autoLoadLayout = document.body.dataset.autoLoadLayout;
    const gameMode = document.body.dataset.gameMode || 'web';
    
    if (autoLoadLayout !== 'false') {
        // Detect containers and build config
        const layoutConfig = {};
        
        const containers = {
            navbar: '#navbar-container',
            sidebar: '#sidebar-container', 
            footer: '#footer-container',
            gameHUD: '#game-hud'
        };

        Object.entries(containers).forEach(([key, selector]) => {
            const element = document.querySelector(selector);
            if (element) {
                layoutConfig[key] = {
                    target: selector,
                    enabled: true,
                    options: { animate: true }
                };
            }
        });

        if (Object.keys(layoutConfig).length > 0) {
            console.log('🔄 Auto-loading layout components:', layoutConfig);
            
            window.componentLoader.loadGameLayout(layoutConfig)
                .then(() => {
                    console.log('✅ Game layout loaded successfully');
                    // Dispatch layout ready event
                    document.dispatchEvent(new CustomEvent('gameLayoutReady'));
                })
                .catch(error => {
                    console.error('❌ Game layout loading failed:', error);
                    showToast("Lỗi", "Không thể tải layout components", "error");
                });
        }
    }
});

// Export cho module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComponentLoader;
}