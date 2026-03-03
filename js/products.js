// Danh sách 16 sản phẩm mặc định
const defaultProducts = [
    { id: 1, name: "Sauvage Elixir Parfum", brand: "Dior", category: "Gỗ", price: 4500000, img: "images/sp1.jpg" },
    { id: 2, name: "Bleu De Chanel EDP", brand: "Chanel", category: "Gỗ", price: 4200000, img: "images/sp2.jpg" },
    { id: 3, name: "Oud Wood Intense", brand: "Tom Ford", category: "Gỗ", price: 7900000, img: "images/sp3.jpg" },
    { id: 4, name: "Acqua Di Gio Profondo", brand: "Giorgio Armani", category: "Tươi mát", price: 3200000, img: "images/sp4.jpg" },
    { id: 5, name: "Eros Flame EDP", brand: "Versace", category: "Tươi mát", price: 2800000, img: "images/sp5.jpg" },
    { id: 6, name: "Allure Homme Sport", brand: "Chanel", category: "Tươi mát", price: 3600000, img: "images/sp6.jpg" },
    { id: 7, name: "Dior Homme Intense", brand: "Dior", category: "Gỗ", price: 3500000, img: "images/sp7.jpg" },
    { id: 8, name: "Ombré Leather", brand: "Tom Ford", category: "Gỗ", price: 4800000, img: "images/sp8.jpg" },
    { id: 9, name: "Dylan Blue Pour Homme", brand: "Versace", category: "Tươi mát", price: 2400000, img: "images/sp9.jpg" },
    { id: 10, name: "Aventus Cologne", brand: "Creed", category: "Tươi mát", price: 8500000, img: "images/sp10.jpg" },
    { id: 11, name: "Fahrenheit EDT", brand: "Dior", category: "Gỗ", price: 3100000, img: "images/sp11.jpg" },
    { id: 12, name: "Égoïste Pour Homme", brand: "Chanel", category: "Gỗ", price: 3800000, img: "images/sp12.jpg" },
    { id: 13, name: "Y Eau De Parfum", brand: "YSL", category: "Tươi mát", price: 3100000, img: "images/sp13.jpg" },
    { id: 14, name: "Terre d'Hermès", brand: "Hermes", category: "Gỗ", price: 3400000, img: "images/sp14.jpg" },
    { id: 15, name: "Tobacco Vanille", brand: "Tom Ford", category: "Gỗ", price: 8200000, img: "images/sp15.jpg" },
    { id: 16, name: "Pour Homme EDT", brand: "Versace", category: "Tươi mát", price: 2100000, img: "images/sp16.jpg" }
];

// KHỞI TẠO HOẶC LẤY DỮ LIỆU TỪ LOCAL STORAGE (Cơ sở dữ liệu ảo)
if (!localStorage.getItem('luxProducts')) {
    localStorage.setItem('luxProducts', JSON.stringify(defaultProducts));
}
const products = JSON.parse(localStorage.getItem('luxProducts'));

// Định dạng tiền tệ VNĐ
const formatVN = (num) => num.toLocaleString('vi-VN') + ' ₫';

// Hàm in sản phẩm ra màn hình
const renderShop = (data, elementId = 'product-grid') => {
    const grid = document.getElementById(elementId);
    if (!grid) return;
    if (data.length === 0) return grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; color:#888; padding: 40px 0;">Không tìm thấy sản phẩm phù hợp.</p>';
    
    grid.innerHTML = data.map(p => `
        <div class="card">
            <a href="product-detail.html?id=${p.id}">
                <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/500x500/1a1a1a/D4AF37?text=LUX.'">
            </a>
            <h4>${p.brand}</h4>
            <h2><a href="product-detail.html?id=${p.id}">${p.name}</a></h2>
            <div class="price">${formatVN(parseInt(p.price))}</div>
            <button class="btn" onclick="addToCart(${p.id})">Thêm Vào Giỏ</button>
        </div>`).join('');
};

// Hàm lọc sản phẩm
const filterShop = () => {
    const brand = document.querySelector('input[name="brand"]:checked')?.value || 'all';
    const cat = document.querySelector('input[name="category"]:checked')?.value || 'all';
    
    let filtered = products.filter(p => {
        let matchBrand = (brand === 'all' || p.brand === brand);
        let matchCat = (cat === 'all' || p.category === cat);
        return matchBrand && matchCat;
    });
    
    renderShop(filtered, 'product-grid');
};

document.querySelectorAll('.sidebar input').forEach(el => el.addEventListener('change', filterShop));

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('product-grid')) renderShop(products, 'product-grid');
    if (document.getElementById('featured-grid')) renderShop(products.slice(0, 4), 'featured-grid');
});