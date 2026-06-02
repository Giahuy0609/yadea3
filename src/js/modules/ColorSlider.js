export default class ColorSlider {
    constructor() {
        // Định vị vùng chọn an toàn trong khối slider màu E3 mới
        this.container = document.getElementById('e3-color-slider');
        if (!this.container) return;

        // Truy vấn danh sách nút tròn chọn màu và các khối xe
        this.dots = this.container.querySelectorAll('.ctrl-dot');
        this.bikeItems = this.container.querySelectorAll('.bike-display-item');
        
        if (this.dots.length === 0 || this.bikeItems.length === 0) return;

        this.init();
    }

    init() {
        this.dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetDot = e.currentTarget;
                
                // Khóa xử lý: Nếu click trúng màu xe đang hiển thị sẵn thì dừng lại
                if (targetDot.classList.contains('is-active')) return;

                // 1. Quản lý trạng thái Active trên hàng nút bấm màu
                this.dots.forEach(d => d.classList.remove('is-active'));
                targetDot.classList.add('is-active');

                // 2. Thu thập chuỗi variant của màu xe được chọn (Ví dụ: variant-red)
                const targetColorVariant = targetDot.getAttribute('data-target');

                // 3. Thực hiện hoán đổi class để kích hoạt bộ chuyển động chậm trong CSS
                this.bikeItems.forEach(item => {
                    item.classList.remove('is-visible');

                    // Kích hoạt hiển thị cho khối xe trùng khớp dữ liệu nút bấm
                    if (item.classList.contains(targetColorVariant)) {
                        item.classList.add('is-visible');
                    }
                });
            });
        });
    }
}