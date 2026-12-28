const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");
const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("input-ngay");
const inputThang = document.getElementById("input-thang");
const inputNam = document.getElementById("input-nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function hienThiNgay(ngay, thang, nam) {
    const d = new Date(nam, thang - 1, ngay);
    if (
        Number.isNaN(d.getTime()) ||
        d.getFullYear() !== nam ||
        d.getMonth() !== thang - 1 ||
        d.getDate() !== ngay
    ) {
        thongBaoLoi.textContent = "Ngày không hợp lệ. Vui lòng kiểm tra lại ngày, tháng, năm.";
        return false;
    }

    thongBaoLoi.textContent = "";
    hienNam.textContent = String(nam);
    hienThang.textContent = `Tháng ${thang}`;
    hienNgay.textContent = String(ngay);
    hienThu.textContent = dinhDangThu.format(d);
    return true;
}

formLich.addEventListener("submit", (event) => {
    event.preventDefault();
    const ngay = Number.parseInt(inputNgay.value, 10);
    const thang = Number.parseInt(inputThang.value, 10);
    const nam = Number.parseInt(inputNam.value, 10);
    hienThiNgay(ngay, thang, nam);
});

const homNay = new Date();
inputNgay.value = String(homNay.getDate());
inputThang.value = String(homNay.getMonth() + 1);
inputNam.value = String(homNay.getFullYear());
capNhatLoiChao();
hienThiNgay(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
