/**
 * GitHub 中文化插件的内容脚本
 * 负责检测和翻译页面内容，专有名词不翻译，其它内容正常翻译
 */

/**
 * 专有名词白名单，这些词不会被翻译
 * @type {string[]}
 */
const properNouns = [
    'Chrome', 'Google', 'Microsoft', 'Apple', 'Amazon', 'AWS', 'GitHub', 'GitLab', 'Slack', 'Zoom', 'Figma', 'Notion', 'OpenAI', 'ChatGPT',
    'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'HTML', 'CSS', 'SQL', 'NoSQL', 'GraphQL', 'REST',
    'React', 'Vue', 'Angular', 'Node.js', 'Node', 'npm', 'Docker', 'Kubernetes', 'Linux', 'macOS', 'Windows', 'PostgreSQL', 'MongoDB', 'MySQL',
    'VS Code', 'Visual Studio', 'iOS', 'Android', 'TensorFlow', 'PyTorch', 'Redis', 'Jupyter', 'Colab', 'Bitbucket', 'Heroku', 'Firebase', 'Azure',
    'API', 'CLI', 'UI', 'UX', 'IDE', 'SDK', 'JSON', 'YAML', 'Markdown', 'HTML5', 'CSS3', 'Sass', 'Less', 'Bootstrap', 'Webpack', 'Babel', 'Electron',
    'python', 'javascript', 'java', 'c++', 'c#', 'ruby', 'php', 'html', 'css', 'react', 'vue', 'angular', 'node', 'npm', 'git', 'github', 'docker', 'kubernetes', 'aws', 'azure', 'linux', 'windows', 'macos', 'api', 'rest', 'graphql', 'sql', 'nosql', 'mongodb', 'mysql', 'postgresql'
];

/**
 * 判断片段是否为专有名词
 * @param {string} frag - 片段
 * @returns {boolean}
 */
function isProperNoun(frag) {
    return properNouns.some(term => new RegExp(`^${term}$`, 'i').test(frag));
}

/**
 * 按专有名词分段，非专有名词片段整体翻译
 * @param {string} text - 要翻译的文本
 * @returns {Promise<string>} - 翻译后的文本
 */
async function translateText(text) {
    if (!text || text.trim() === '') return text;
    // 构建正则，按所有专有名词切分
    const pattern = properNouns
        .map(term => term.replace(/[.+*?^${}()|[\]\\]/g, '\\$&'))
        .join('|');
    const regex = new RegExp(`(${pattern})`, 'gi');
    // 切分并标记
    const fragments = text.split(regex).filter(Boolean);
    let result = '';
    for (const frag of fragments) {
        if (isProperNoun(frag)) {
            result += frag;
        } else {
            try {
                const response = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=' + encodeURIComponent(frag));
                const data = await response.json();
                result += data[0][0][0];
            } catch (error) {
                console.error('翻译出错:', error);
                result += frag;
            }
        }
    }
    return result;
}

/**
 * 处理文本节点
 * @param {Node} node - 要处理的节点
 */
async function processTextNode(node) {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
        const translatedText = await translateText(node.textContent);
        if (translatedText !== node.textContent) {
            node.textContent = translatedText;
        }
    }
}

/**
 * 处理元素节点
 * @param {Element} element - 要处理的元素
 */
async function processElement(element) {
    // 跳过代码块和特定元素
    if (element.tagName === 'CODE' || 
        element.tagName === 'PRE' || 
        element.classList.contains('highlight') ||
        element.classList.contains('code')) {
        return;
    }

    // 处理文本节点
    for (const node of element.childNodes) {
        if (node.nodeType === Node.TEXT_NODE) {
            await processTextNode(node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
            await processElement(node);
        }
    }
}

/**
 * 观察 DOM 变化
 */
function observeDOMChanges() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    processElement(node);
                }
            });
        });
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
}

// 初始化
async function init() {
    await processElement(document.body);
    observeDOMChanges();
}

// 当页面加载完成后开始处理
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
} 