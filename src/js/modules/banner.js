import { gsap } from "gsap"; // Import cú pháp chuẩn của GSAP 3

export default class BannerAnimation {
    constructor() {
        // 1. Tìm thẻ section banner dựa theo HTML mới của bạn
        // Hỗ trợ cả class .banner và .section-banner để tránh bị đơ
        this.bannerElement = document.querySelector('.banner') || document.querySelector('.section-banner');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không có banner trên trang hiện tại
        if (!this.bannerElement) return;

        // 2. Tìm các phần tử con bên trong (Dùng JS thuần tăng tốc độ xử lý)
        this.bikeImage = this.bannerElement.querySelector('.banner__bike');
        this.bannerIcon = this.bannerElement.querySelector('.banner__logo');
        this.bannerCTA = this.bannerElement.querySelector('.banner__cta');

        // 3. Khởi chạy cấu hình và phát hiệu ứng
        this.setupTimeline();
        this.bindEvents();
    }

    setupTimeline() {
        // Tính toán khoảng cách trượt (2% chiều rộng màn hình)
        const xOffset = window.innerWidth * 0.02;

        // Khởi tạo Timeline mới và đặt ở trạng thái chờ kích hoạt
        this.tl = gsap.timeline({ paused: true });

        // Cài đặt trạng thái tàng hình ẩn giấu lúc ban đầu
        gsap.set(this.bikeImage, { opacity: 0, x: xOffset });     // Xe lệch phải
        gsap.set(this.bannerIcon, { opacity: 0, x: -xOffset });   // Logo lệch trái
        gsap.set(this.bannerCTA, { opacity: 0 });                 // Nút CTA ẩn tại chỗ

        /**
         * CHỈNH SỬA ĐỂ HIỆN RA TỪ TỪ:
         * - duration: Tăng thời gian chuyển động lên (0.8s cho xe và logo) để tạo độ thong thả.
         * - ease: Thêm "power2.out" giúp các phần tử lướt ra mượt mà và giảm tốc êm ái về cuối.
         * - position parameter: Điều chỉnh nhịp gối đầu (-=0.45 và -=0.3) để các lớp chuyển động đan xen thanh lịch.
         */
        this.tl
            // 1. Chiếc xe trượt từ phải vào và hiện lên rất thong thả trong 1.5 giây
            .to(this.bikeImage, { 
                duration: 1.5, 
                opacity: 1, 
                x: 0, 
                ease: "power3.out" 
            })
            
            // 2. Logo trượt từ trái vào với độ trễ đan xen mượt mà
            .to(this.bannerIcon, { 
                duration: 1.5, 
                opacity: 1, 
                x: 0, 
                ease: "power3.out" 
            }, "-=1.0") 
            
            // 3. Nút bấm CTA hiện ra sau cùng
            .to(this.bannerCTA, {
                duration: 1.0, 
                opacity: 1, 
                ease: "power2.out" 
            }, "-=0.6"); 
    }

    bindEvents() {
        if (typeof e3Listener !== 'undefined') {
            e3Listener.on('page-start', () => {
                this.tl.play();
            });
        }
        
        this.tl.play();
    }
}