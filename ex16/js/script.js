const formThem = document.getElementById("form-them");
const oNhapViec = document.getElementById("o-nhap-viec");
const dsViecEl = document.getElementById("ds-viec");
const demViecEl = document.getElementById("dem-viec");

let congViec = [
    { id: 1, ten: "Ôn lại thẻ ngữ nghĩa HTML5", done: true },
    { id: 2, ten: "Hoàn thành bài tập CSS Grid & Flexbox", done: false },
    { id: 3, ten: "Thực hành thao tác DOM với JavaScript", done: false },
];
let nextId = 4;

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function render() {
    if (congViec.length === 0) {
        dsViecEl.innerHTML = '<li class="rong">Chưa có công việc nào. Hãy thêm công việc mới!</li>';
    } else {
        dsViecEl.innerHTML = congViec
            .map(
                (item) => `
            <li class="${item.done ? "done" : ""}" data-id="${item.id}">
                <button type="button" class="muc-chon" data-action="toggle" aria-pressed="${item.done}">
                    <span class="o-kiem" aria-hidden="true">✓</span>
                    <span class="ten-viec">${escapeHtml(item.ten)}</span>
                </button>
                <button type="button" class="nut-xoa" data-action="delete">Xoá</button>
            </li>`
            )
            .join("");
    }

    const chuaXong = congViec.filter((item) => !item.done).length;
    demViecEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

formThem.addEventListener("submit", (event) => {
    event.preventDefault();
    const ten = oNhapViec.value.trim();
    if (!ten) return;
    congViec.push({ id: nextId++, ten, done: false });
    oNhapViec.value = "";
    oNhapViec.focus();
    render();
});

dsViecEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    const li = btn.closest("li");
    if (!li) return;
    const id = Number(li.dataset.id);

    if (btn.dataset.action === "toggle") {
        congViec = congViec.map((item) =>
            item.id === id ? { ...item, done: !item.done } : item
        );
        render();
    } else if (btn.dataset.action === "delete") {
        congViec = congViec.filter((item) => item.id !== id);
        render();
    }
});

render();
