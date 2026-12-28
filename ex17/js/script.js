const form = document.getElementById("form-dang-ky");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");
const ketQua = document.getElementById("ket-qua");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setStatus(input, tbId, valid, message) {
    const tb = document.getElementById(tbId);
    input.classList.remove("loi", "ok");
    tb.classList.remove("loi", "ok");
    if (valid) {
        input.classList.add("ok");
        tb.classList.add("ok");
        tb.textContent = "✓ Hợp lệ";
    } else {
        input.classList.add("loi");
        tb.classList.add("loi");
        tb.textContent = `✗ ${message}`;
    }
    return valid;
}

function checkHoTen() {
    const val = hoTen.value.trim();
    if (!val) return setStatus(hoTen, "tb-ho-ten", false, "Họ và tên không được để trống.");
    if (val.length < 2) return setStatus(hoTen, "tb-ho-ten", false, "Họ và tên phải có ít nhất 2 ký tự.");
    return setStatus(hoTen, "tb-ho-ten", true);
}

function checkEmail() {
    const val = email.value.trim();
    if (!val) return setStatus(email, "tb-email", false, "Email không được để trống.");
    if (!emailRegex.test(val)) return setStatus(email, "tb-email", false, "Email chưa đúng định dạng (ví dụ: an.nv@tlu.edu.vn).");
    return setStatus(email, "tb-email", true);
}

function checkMatKhau() {
    const val = matKhau.value;
    if (val.length < 6) return setStatus(matKhau, "tb-mat-khau", false, "Mật khẩu phải có ít nhất 6 ký tự.");
    return setStatus(matKhau, "tb-mat-khau", true);
}

function checkXacNhan() {
    const val = xacNhan.value;
    if (!val) return setStatus(xacNhan, "tb-xac-nhan", false, "Vui lòng nhập lại mật khẩu.");
    if (val !== matKhau.value) return setStatus(xacNhan, "tb-xac-nhan", false, "Mật khẩu xác nhận không khớp.");
    return setStatus(xacNhan, "tb-xac-nhan", true);
}

hoTen.addEventListener("input", checkHoTen);
email.addEventListener("input", checkEmail);
matKhau.addEventListener("input", () => {
    checkMatKhau();
    if (xacNhan.value.length > 0) checkXacNhan();
});
xacNhan.addEventListener("input", checkXacNhan);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const ok1 = checkHoTen();
    const ok2 = checkEmail();
    const ok3 = checkMatKhau();
    const ok4 = checkXacNhan();
    if (ok1 && ok2 && ok3 && ok4) {
        ketQua.hidden = false;
        ketQua.textContent = `✓ Đăng ký thành công cho tài khoản ${email.value.trim()}!`;
    } else {
        ketQua.hidden = true;
    }
});
