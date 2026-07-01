console.log("Copy Collector 실행");

let lastClipboard = "";

function showToast(message) {

    let toast = document.getElementById("copyCollectorToast");

    if (!toast) {

        toast = document.createElement("div");
        toast.id = "copyCollectorToast";

        toast.style.position = "fixed";
        toast.style.bottom = "20px";
        toast.style.right = "20px";
        toast.style.background = "#16a34a";
        toast.style.color = "#fff";
        toast.style.padding = "10px 16px";
        toast.style.borderRadius = "8px";
        toast.style.fontWeight = "bold";
        toast.style.zIndex = "999999";

        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(toast.timer);

    toast.timer = setTimeout(() => {
        toast.style.display = "none";
    }, 1000);
}

function saveText(text) {

    chrome.storage.local.get(["copies"], result => {

        let list = result.copies || [];

        if (list.includes(text)) return;

        // 최신 주소를 위에 저장
        list.unshift(text);

        chrome.storage.local.set({ copies: list });

        console.log("저장 :", text);

        showToast(`✅ 저장 (${list.length}개)`);

    });

}

async function checkClipboard() {

    try {

        const text = (await navigator.clipboard.readText()).trim();

        if (!text) return;

        if (text === lastClipboard) return;

        lastClipboard = text;

        // 주소처럼 보이는 것만 저장
        if (
            text.includes("시") ||
            text.includes("군") ||
            text.includes("구") ||
            text.includes("로") ||
            text.includes("길")
        ) {
            saveText(text);
        }

    } catch (e) {

        // 권한 없으면 무시

    }

}

// 0.5초마다 확인
setInterval(checkClipboard, 500);