document.addEventListener("DOMContentLoaded", function () {
    // 1. Lấy các phần tử HTML bằng ID
    let btnThem = document.getElementById("btn-them");
    let inputCongViec = document.getElementById("ten-cong-viec");
    let ulDanhSach = document.getElementById("danh-sach-cv");


    function themCongViec() {
        let noiDung = inputCongViec.value.trim();


        if (noiDung === "") {
            alert("Vui lòng nhập tên công việc!");
            return;
        }


        let li = document.createElement("li");
        li.innerHTML = `
            <span>${noiDung}</span>
            <button class="btn-xoa">Xóa</button>
        `;


        li.addEventListener("click", function (e) {

            if (e.target.tagName !== "BUTTON") {
                li.classList.toggle("completed");
            }
        });

        let btnXoa = li.querySelector(".btn-xoa");
        btnXoa.addEventListener("click", function () {
            li.remove();
        });

        ulDanhSach.appendChild(li);


        inputCongViec.value = "";
        inputCongViec.focus();
    }

    btnThem.addEventListener("click", themCongViec);


    inputCongViec.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            themCongViec();
        }
    });
});