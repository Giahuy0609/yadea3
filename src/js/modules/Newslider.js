export default class Newslider {
    constructor() {
        this.container = document.getElementById('js-news-slider');
        if (!this.container) return;

        // Đảm bảo container ẩn các slide thừa lơ lửng bên ngoài
        this.container.style.overflow = 'hidden';
        this.container.style.position = 'relative';

        // Tự động tạo thanh ray (track) bọc bên trong bằng JS
        this.track = document.createElement('div');
        this.track.style.display = 'flex';
        this.track.style.alignItems = 'stretch';
        this.track.style.width = '100%';
        this.track.style.willChange = 'transform';

        // Lấy danh sách các div bọc slide hiện tại của bạn
        this.initialSlides = Array.from(this.container.children);
        this.totalRealItems = this.initialSlides.length; // Hiện tại là 5 items

        // Đẩy toàn bộ slide con của bạn vào trong thanh ray mới tạo
        this.initialSlides.forEach(slide => {
            slide.style.flex = '0 0 25%'; // Phân bổ ban đầu cho 4 items
            slide.style.boxSizing = 'border-box';
            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            this.track.appendChild(slide);
        });
        this.container.appendChild(this.track);

        // Khởi tạo các thông số cấu hình hình học
        this.slidesToShow = 4; // Hiển thị 4 items cố định trên hàng ngang Desktop lớn
        this.isDragging = false;
        this.startX = 0;
        this.currentTranslate = 0;
        this.prevTranslate = 0;
        this.currentIndex = this.slidesToShow; // Tọa độ bắt đầu sau khối bản sao đầu tiên

        this.container.setAttribute('role', 'region');
        this.container.setAttribute('aria-live', 'polite');

        this.init();
    }

    init() {
        this.cloneBoundaries();
        this.updateGeometry();
        this.bindEvents();
        
        // Lắng nghe sự kiện thay đổi kích thước màn hình
        window.addEventListener('resize', () => this.updateGeometry());
    }

    // 🌟 THUẬT TOÁN NHÂN BẢN: Tạo vùng đệm 2 đầu để slider chạy vòng lặp vô tận
    cloneBoundaries() {
        const realSlides = Array.from(this.track.children);
        
        // Trích xuất các ô đầu và cuối để copy nhân bản
        const startClones = realSlides.slice(0, Math.ceil(this.slidesToShow)).map(node => node.cloneNode(true));
        const endClones = realSlides.slice(-Math.ceil(this.slidesToShow)).map(node => node.cloneNode(true));

        startClones.forEach(clone => this.track.appendChild(clone));
        endClones.reverse().forEach(clone => this.track.insertBefore(clone, this.track.firstChild));
    }

    updateGeometry() {
        const width = window.innerWidth;
        
        // Tái responsive lượng hiển thị theo độ rộng màn hình
        if (width <= 576) this.slidesToShow = 1.2; // Trên mobile hiển thị 1 ô và lộ nhẹ đuôi ô tiếp theo
        else if (width <= 992) this.slidesToShow = 2;
        else if (width <= 1199) this.slidesToShow = 3;
        else this.slidesToShow = 4; // Màn hình lớn giữ phom 4 items gọn gàng

        // Tính toán pixel thực tế dựa trên độ rộng của container chia cho số lượng ô hiển thị ngoài
        this.itemWidth = this.container.offsetWidth / Math.floor(this.slidesToShow);
        
        // Cập nhật lại width CSS chuẩn chỉ cho tất cả các ô (bao gồm các ô đã nhân bản)
        const allSlides = Array.from(this.track.children);
        allSlides.forEach(slide => {
            slide.style.width = `${this.itemWidth}px`;
            slide.style.flex = `0 0 ${this.itemWidth}px`;
        });

        // Đẩy thanh ray hiển thị đúng ô gốc ban đầu
        this.currentTranslate = -this.itemWidth * Math.ceil(this.slidesToShow);
        this.prevTranslate = this.currentTranslate;
        this.applyTransform();
    }

    bindEvents() {
        // Nhận diện tương tác đồng thời chuột Desktop và vuốt chạm Điện thoại
        this.container.addEventListener('pointerdown', this.onDragStart.bind(this));
        this.container.addEventListener('pointermove', this.onDragMove.bind(this));
        this.container.addEventListener('pointerup', this.onDragEnd.bind(this));
        this.container.addEventListener('pointerleave', this.onDragEnd.bind(this));

        // Liên kết sự kiện click cho 2 nút mũi tên cơ học của bạn
        const prevBtn = document.getElementById('js-news-prev');
        const nextBtn = document.getElementById('js-news-next');
        
        if (prevBtn) prevBtn.addEventListener('click', () => this.navigate(-1));
        if (nextBtn) nextBtn.addEventListener('click', () => this.navigate(1));

        // Chặn hoàn toàn hành vi kéo giật ảnh mặc định lỗi của các trình duyệt
        this.container.addEventListener('dragstart', e => e.preventDefault());
    }

    onDragStart(e) {
        this.isDragging = true;
        this.startX = e.clientX;
        this.track.style.transition = 'none'; // Gỡ bỏ animation để thanh ray bám dính theo tay khi di chuyển
    }

    onDragMove(e) {
        if (!this.isDragging) return;
        const currentX = e.clientX;
        const deltaX = currentX - this.startX;
        
        this.currentTranslate = this.prevTranslate + deltaX;
        this.applyTransform();
        
        // Kiểm tra tọa độ biên liên tục để đổi vị trí lén trong lúc kéo chuột tốc độ cao
        this.checkTeleportBoundaries(); 
    }

    onDragEnd() {
        if (!this.isDragging) return;
        this.isDragging = false;

        // Tính toán xem vị trí khi thả tay gần với ô nào nhất để hút (snap) về tọa độ ô đó
        const exactIndex = -this.currentTranslate / this.itemWidth;
        this.currentIndex = Math.round(exactIndex);

        this.snapToGrid();
    }

    navigate(direction) {
        // Đặt gia tốc chuyển động mượt mà cho nút bấm cơ học
        this.track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        this.currentIndex += direction;
        this.currentTranslate = -this.currentIndex * this.itemWidth;
        this.applyTransform();

        // Chờ hiệu ứng chuyển động hoàn tất (400ms) rồi tiến hành đổi vị trí lén
        setTimeout(() => this.checkTeleportBoundaries(true), 400);
    }

    snapToGrid() {
        this.track.style.transition = 'transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)';
        this.currentTranslate = -this.currentIndex * this.itemWidth;
        this.prevTranslate = this.currentTranslate;
        this.applyTransform();
    }

    applyTransform() {
        this.track.style.transform = `translateX(${this.currentTranslate}px)`;
    }

    // 🌟 THUẬT TOÁN DỊCH VỊ TRÍ LÉN: Đánh lừa thị giác khi spam lướt liên tục
    checkTeleportBoundaries(forceSnap = false) {
        const offsetClones = Math.ceil(this.slidesToShow);
        const totalRealWidth = this.itemWidth * this.totalRealItems;

        // Khi kéo lướt kịch biên bên TRÁI
        if (this.currentIndex < offsetClones) {
            this.track.style.transition = 'none';
            this.currentIndex += this.totalRealItems;
            this.currentTranslate = -this.currentIndex * this.itemWidth;
            if (forceSnap) this.prevTranslate = this.currentTranslate;
            this.applyTransform();
        }
        
        // Khi kéo lướt kịch biên bên PHẢI
        if (this.currentIndex >= offsetClones + this.totalRealItems) {
            this.track.style.transition = 'none';
            this.currentIndex -= this.totalRealItems;
            this.currentTranslate = -this.currentIndex * this.itemWidth;
            if (forceSnap) this.prevTranslate = this.currentTranslate;
            this.applyTransform();
        }

        if (!this.isDragging) {
            this.prevTranslate = this.currentTranslate;
        }
    }
}