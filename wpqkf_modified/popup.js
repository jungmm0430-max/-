function load() {
chrome.storage.local.get(["copies"], ({copies=[]})=>{
count.textContent=`총 ${copies.length}개`;
list.innerHTML=copies.map((v,i)=>`<label><input type="checkbox" class="sel" data-i="${i}"> ${i+1}. ${v}</label><br><br>`).join("");
});
}
load();
deleteSelected.onclick=()=>{
chrome.storage.local.get(["copies"],({copies=[]})=>{
const del=[...document.querySelectorAll(".sel:checked")].map(e=>+e.dataset.i);
if(!del.length){alert("선택된 항목이 없습니다.");return;}
if(!confirm(`${del.length}개 항목을 삭제하시겠습니까?`))return;
chrome.storage.local.set({copies:copies.filter((_,i)=>!del.includes(i))},load);
});
};
clear.onclick=()=>{if(confirm("전체 삭제하시겠습니까?"))chrome.storage.local.clear(load);};
download.onclick=() => {

    chrome.storage.local.get(["copies"], (result) => {

        const list = result.copies || [];

        if (list.length === 0) {

            alert("저장된 주소가 없습니다.");

            return;

        }

        let csv = "번호,주소\r\n";

        list.forEach((item, index) => {

            csv += `${index + 1},"${item.replace(/"/g, '""')}"\r\n`;

        });

        const blob = new Blob(
            ["\uFEFF" + csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        const now = new Date();

        const filename =
            `주소목록_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}_${String(now.getHours()).padStart(2, "0")}-${String(now.getMinutes()).padStart(2, "0")}.csv`;

        a.href = url;
        a.download = filename;

        document.body.appendChild(a);

        a.click();

        document.body.removeChild(a);

        URL.revokeObjectURL(url);

    });

};