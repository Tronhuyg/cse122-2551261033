const nutDoiNen = document.getElementById("nut-doi-nen");
const dongTrangThai = document.getElementById("dong-trang-thai");

function apDungCheDo(isDark) {
    document.body.classList.toggle("toi", isDark);
    nutDoiNen.setAttribute("aria-pressed", String(isDark));
    dongTrangThai.innerHTML = isDark
        ? "Giao diện hiện tại: <strong>Tối (Dark Mode)</strong>"
        : "Giao diện hiện tại: <strong>Sáng (Light Mode)</strong>";
}

try {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") apDungCheDo(true);
} catch {
    // Bỏ qua nếu trình duyệt chặn localStorage trên file://
}

nutDoiNen.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("toi");
    apDungCheDo(isDark);
    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }
});
