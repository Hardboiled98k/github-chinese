/**
 * 后台服务脚本
 */

// 监听插件安装事件
chrome.runtime.onInstalled.addListener(() => {
    // 设置默认状态
    chrome.storage.local.set({ translationEnabled: true });
});

// 监听来自内容脚本的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getTranslationState') {
        chrome.storage.local.get(['translationEnabled'], (result) => {
            sendResponse({ enabled: result.translationEnabled !== false });
        });
        return true;
    }
}); 