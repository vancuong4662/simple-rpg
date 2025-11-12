function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.onload = callback;
    document.head.appendChild(script);
}

const scripts = [
    '/static/js/support.js',
    '/static/js/modal.js',
    '/static/js/ui.js'
];

function loadScriptsSequentially(scripts, index = 0) {
    if (index < scripts.length) {
        loadScript(scripts[index], () => loadScriptsSequentially(scripts, index + 1));
    }
}

loadScriptsSequentially(scripts);