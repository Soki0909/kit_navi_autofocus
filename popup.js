const DEFAULT_SETTINGS = {
    redirect: true,
    login_focus: true,
    kitnavi_focus: true,
    force_pc_mode: true
};

function $id(id) { return document.getElementById(id); }

document.addEventListener('DOMContentLoaded', () => {
    // 既存設定を読み込む
    chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
        $id('redirect').checked = settings.redirect;
        $id('login_focus').checked = settings.login_focus;
        $id('kitnavi_focus').checked = settings.kitnavi_focus;
        $id('force_pc_mode').checked = settings.force_pc_mode;
    });

    // 保存してタブをリロードしてポップアップを閉じる
    $id('saveAndCloseButton').addEventListener('click', () => {
        const toSave = {
            redirect: $id('redirect').checked,
            login_focus: $id('login_focus').checked,
            kitnavi_focus: $id('kitnavi_focus').checked,
            force_pc_mode: $id('force_pc_mode').checked
        };

        chrome.storage.sync.set(toSave, () => {
            // 現在のアクティブタブをリロード
            try {
                chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
                    if (tabs && tabs[0] && typeof chrome.tabs.reload === 'function') {
                        chrome.tabs.reload(tabs[0].id);
                    }
                    // ポップアップを閉じる
                    window.close();
                });
            } catch (e) {
                // 何か問題があればそれでもポップアップを閉じる
                console.error('タブのリロード中にエラー:', e);
                window.close();
            }
        });
    });
});
