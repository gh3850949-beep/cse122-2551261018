const nutGat = document.getElementById("nutGat");
const ghiChu = document.getElementById("ghiChu");

function apDungGiaoDien(laToi) {
    document.body.classList.toggle("toi", laToi);
    nutGat.setAttribute("aria-checked", laToi ? "true" : "false");
    ghiChu.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

let daLuu = null;
try {
    daLuu = localStorage.getItem("giaoDien");
} catch (loi) {
    // Trình duyệt chặn lưu trữ thì dùng giao diện mặc định.
    daLuu = null;
}
const maySuDungToi = window.matchMedia("(prefers-color-scheme: dark)").matches;
apDungGiaoDien(daLuu ? daLuu === "toi" : maySuDungToi);

nutGat.addEventListener("click", function () {
    const laToi = !document.body.classList.contains("toi");
    apDungGiaoDien(laToi);
    try {
        localStorage.setItem("giaoDien", laToi ? "toi" : "sang");
    } catch (loi) {
        // Không lưu được thì bỏ qua.
    }
});