const khungDongHo = document.getElementById("dong-ho");
const hopLoiChao = document.getElementById("loi-chao");

function anhChuSo(so) {
    const ten = String(so).padStart(2, "0");
    return `<img src="images/${ten}.gif" alt="Số ${so}" width="36" height="52">`;
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();
    const lopHaiCham = giay % 2 === 0 ? "" : " class=\"nhap-nhay\"";

    khungDongHo.innerHTML = [
        anhChuSo(Math.floor(gio / 10)),
        anhChuSo(gio % 10),
        `<img src="images/haicham.gif" alt=":" width="18" height="52"${lopHaiCham}>`,
        anhChuSo(Math.floor(phut / 10)),
        anhChuSo(phut % 10),
        `<img src="images/haicham.gif" alt=":" width="18" height="52"${lopHaiCham}>`,
        anhChuSo(Math.floor(giay / 10)),
        anhChuSo(giay % 10),
    ].join("");

    if (gio < 12) {
        hopLoiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        hopLoiChao.textContent = "Chào buổi chiều!";
    } else {
        hopLoiChao.textContent = "Chào buổi tối!";
    }
}

capNhat();
setInterval(capNhat, 1000);
