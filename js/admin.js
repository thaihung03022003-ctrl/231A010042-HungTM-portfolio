// Hàm hiển thị danh sách sản phẩm trong trang Admin
const renderAdminTable = () => {
    const tbody = document.getElementById('admin-product-list');
    if (!tbody) return;

    // Lấy dữ liệu mới nhất từ LocalStorage
    const currentProducts = JSON.parse(localStorage.getItem('luxProducts')) || [];

    if (currentProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Kho hàng trống.</td></tr>';
        return;
    }

    tbody.innerHTML = currentProducts.map((p, index) => `
        <tr>
            <td>#${p.id}</td>
            <td><img src="${p.img}" onerror="this.src='https://via.placeholder.com/50x50/1a1a1a/D4AF37?text=LUX'"></td>
            <td style="text-align: left;"><strong>${p.name}</strong><br><span style="font-size:12px; color:var(--text-muted);">${p.category}</span></td>
            <td>${p.brand}</td>
            <td style="color: var(--gold); font-weight: bold;">${parseInt(p.price).toLocaleString('vi-VN')} ₫</td>
            <td>
                <button onclick="deleteProduct(${index})" style="background: none; border: none; color: #d32f2f; cursor: pointer; font-size: 18px;" title="Xóa">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
};

// Hàm xử lý Thêm sản phẩm mới
const addProductForm = document.getElementById('add-product-form');
if (addProductForm) {
    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Ngăn load lại trang

        const currentProducts = JSON.parse(localStorage.getItem('luxProducts')) || [];
        
        // Tạo ID mới (Lấy ID cao nhất hiện tại + 1)
        const newId = currentProducts.length > 0 ? Math.max(...currentProducts.map(p => p.id)) + 1 : 1;

        // Tạo object sản phẩm mới
        const newProduct = {
            id: newId,
            name: document.getElementById('p-name').value,
            brand: document.getElementById('p-brand').value,
            category: document.getElementById('p-cat').value,
            price: parseInt(document.getElementById('p-price').value),
            img: document.getElementById('p-img').value
        };

        // Thêm vào mảng và lưu lại
        currentProducts.push(newProduct);
        localStorage.setItem('luxProducts', JSON.stringify(currentProducts));

        // Reset form và vẽ lại bảng
        addProductForm.reset();
        renderAdminTable();
        alert('Đã thêm sản phẩm thành công!');
    });
}

// Hàm Xóa sản phẩm
const deleteProduct = (index) => {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này khỏi cửa hàng không?')) {
        const currentProducts = JSON.parse(localStorage.getItem('luxProducts')) || [];
        currentProducts.splice(index, 1); // Xóa 1 phần tử tại vị trí index
        localStorage.setItem('luxProducts', JSON.stringify(currentProducts)); // Lưu lại
        renderAdminTable(); // Vẽ lại bảng
    }
};

// Khởi chạy khi vào trang admin
document.addEventListener('DOMContentLoaded', () => {
    renderAdminTable();
});