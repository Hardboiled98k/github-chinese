/**
 * 弹出窗口的交互逻辑
 */

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('translationToggle');

    // 从存储中加载状态
    chrome.storage.local.get(['translationEnabled'], (result) => {
        toggle.checked = result.translationEnabled !== false;
    });

    // 监听开关变化
    toggle.addEventListener('change', () => {
        const enabled = toggle.checked;
        
        // 保存状态
        chrome.storage.local.set({ translationEnabled: enabled });

        // 向当前标签页发送消息
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            chrome.tabs.sendMessage(tabs[0].id, {
                action: 'toggleTranslation',
                enabled: enabled
            });
        });
    });
}); 