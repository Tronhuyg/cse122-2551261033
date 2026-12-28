const kyQuanList = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi",
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg",
        alt: "Bên trong Hang Sơn Đoòng tại Quảng Bình",
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg",
        alt: "Thác Bản Giốc hùng vĩ ở Cao Bằng",
    },
    {
        ten: "Fansipan",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
        anh: "images/4-fansipan.jpg",
        alt: "Biển mây trên đỉnh Fansipan ở Lào Cai",
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg",
        alt: "Sông nước Đồng bằng sông Cửu Long",
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phong-nha.jpg",
        alt: "Thạch nhũ kỳ ảo trong Động Phong Nha",
    },
];

const container = document.getElementById("danh-sach-ky-quan");
container.innerHTML = kyQuanList
    .map(
        (item, index) => `
        <article class="the">
            <img src="${item.anh}" alt="${item.alt}" width="800" height="533">
            <div class="noi-dung">
                <h2>${index + 1}. ${item.ten}</h2>
                <p>${item.moTa}</p>
            </div>
        </article>`
    )
    .join("");
