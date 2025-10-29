// 設定で各機能を ON/OFF できるように chrome.storage.sync から読み取る
const DEFAULT_SETTINGS = {
    redirect: true,
    login_focus: true,
    kitnavi_focus: true,
    force_pc_mode: true
};

window.addEventListener('load', () => {
    // chrome.storage.sync は content script でも利用可能
    try {
        chrome.storage.sync.get(DEFAULT_SETTINGS, (settings) => {
            const url = window.location.href;

            // エラーページからのリダイレクト
            if (settings.redirect && (url === "https://navi.mars.kanazawa-it.ac.jp/portal/403" || url === "https://navi.mars.kanazawa-it.ac.jp/portal/500" || url === "https://navi.mars.kanazawa-it.ac.jp/portal/student/top")) {
                console.log("🔄 エラーページを検出しました。ログインページにリダイレクトします。 (設定: 有効)");
                window.location.href = "https://navi.mars.kanazawa-it.ac.jp/portal/student";
                return;
            }

            // PC表示モードを適用するヘルパー
            const applyPcMode = () => {
                if (!settings.force_pc_mode) return;
                try {
                    window.isResponsible = false;
                    document.body.classList.remove("responsible");
                    document.body.classList.add("notResponsible");
                    window.dispatchEvent(new Event("resize"));
                    console.log("🖥️ PC版表示モードを適用しました");
                } catch (e) {
                    console.warn("⚠️ PC版表示モードの適用に失敗:", e);
                }
            };

            // ログイン画面のフォーカス
            if (settings.login_focus && (url === "https://navi.mars.kanazawa-it.ac.jp/portal/student" || url === "https://navi.mars.kanazawa-it.ac.jp/portal/student/")) {
                applyPcMode();
                const loginBtn = document.getElementById('StudentLoginBtn');
                if (loginBtn) {
                    loginBtn.focus();
                    console.log("✅ ログインボタンにフォーカスを当てました。 (設定: 有効)");
                } else {
                    console.warn("⚠️ ログインボタンが見つかりませんでした。");
                }
            }

            // 学生ポータル画面（KITナビ）のフォーカス
            if (settings.kitnavi_focus && url === "https://navi.mars.kanazawa-it.ac.jp/portal/student/KITP0010001") {
                applyPcMode();
                const kitNaviLinks = document.querySelectorAll("a.crrclmFlow");
                for (const link of kitNaviLinks) {
                    const isKitNavi = link.getAttribute("href") === "javascript:document.headerKitNaviForm.submit()";
                    const containsText = link.textContent.includes("KITナビ");
                    if (isKitNavi && containsText) {
                        link.focus();
                        console.log("✅ KITナビボタンにフォーカスを当てました。 (設定: 有効)");
                        return;
                    }
                }
                console.warn("⚠️ KITナビボタンが見つかりませんでした。");
            }
        });
    } catch (e) {
        console.error('chrome.storage へのアクセスでエラーが発生しました:', e);
    }
});