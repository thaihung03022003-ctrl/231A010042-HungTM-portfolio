document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const checkoutForm = document.getElementById('checkout-form');

    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Đăng nhập thành công!');
            window.location.href = 'index.html';
        });
    }

    if(checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Đặt hàng thành công! Cảm ơn bạn đã tin tưởng LUX PERFUME.');
            localStorage.removeItem('luxCart');
            window.location.href = 'index.html';
        });
    }
});