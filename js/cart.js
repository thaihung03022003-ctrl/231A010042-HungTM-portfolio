let cart = JSON.parse(localStorage.getItem('luxCart')) || [];

const updateCount = () => {
    const el = document.getElementById('cart-count');
    if (el) el.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
};

const addToCart = (id) => {
    if (typeof products === 'undefined') return;
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    
    const exist = cart.find(i => i.id === id);
    exist ? exist.qty++ : cart.push({ ...prod, qty: 1 });
    
    localStorage.setItem('luxCart', JSON.stringify(cart));
    updateCount();
    alert(`Đã thêm ${prod.name} vào giỏ!`);
};

const renderCart = () => {
    const tbody = document.getElementById('cart-body');
    if (!tbody) return;
    let total = 0;
    
    if(cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Giỏ hàng trống.</td></tr>';
        document.getElementById('cart-total').innerText = '0 ₫';
        return;
    }

    tbody.innerHTML = cart.map((item, i) => {
        total += item.price * item.qty;
        return `<tr>
            <td style="text-align:left; display:flex; align-items:center; gap:15px;">
                <img src="${item.img}" style="width:50px; height:50px; object-fit:cover;" onerror="this.style.display='none'">
                <span>${item.brand} - ${item.name}</span>
            </td>
            <td>${item.price.toLocaleString('vi-VN')} ₫</td>
            <td>
                <i class="fa-solid fa-minus" style="cursor:pointer" onclick="changeQty(${i}, -1)"></i>
                <span style="margin: 0 15px;">${item.qty}</span>
                <i class="fa-solid fa-plus" style="cursor:pointer" onclick="changeQty(${i}, 1)"></i>
            </td>
            <td>${(item.price * item.qty).toLocaleString('vi-VN')} ₫</td>
            <td><i class="fa-solid fa-trash" style="color:#d32f2f; cursor:pointer;" onclick="removeCart(${i})"></i></td>
        </tr>`;
    }).join('');
    document.getElementById('cart-total').innerText = total.toLocaleString('vi-VN') + ' ₫';
};

const changeQty = (i, delta) => { cart[i].qty += delta; if(cart[i].qty <= 0) cart.splice(i,1); saveCart(); };
const removeCart = (i) => { cart.splice(i,1); saveCart(); };
const saveCart = () => { localStorage.setItem('luxCart', JSON.stringify(cart)); renderCart(); updateCount(); };

document.addEventListener('DOMContentLoaded', () => { updateCount(); renderCart(); });