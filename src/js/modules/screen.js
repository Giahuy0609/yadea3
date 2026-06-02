import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Nạp thêm plugin kích hoạt khi cuộn trang

// Đăng ký plugin với GSAP 3
gsap.registerPlugin(ScrollTrigger);

export default class ScreenAnimation {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Tìm thẻ section màn hình dựa theo HTML thực tế của bạn
        this.screenSection = document.querySelector('.page-wrapper .section-screen-display');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang hiện tại
        if (!this.screenSection) return;

        // 2. Định vị chính xác các phần tử con bằng Vanilla JS (Thay thế hoàn toàn cho jQuery)
        this.mainContent = this.screenSection.querySelector('.main-content.screen-content');
        this.chargingContent = this.screenSection.querySelector('.main-content.charging-content');
        this.effectHolder = this.screenSection.querySelector('.effect-holder');
        this.screenHolder = this.screenSection.querySelector('.bg-holder');
        this.markerPoint = this.screenSection.querySelector('.marker');

        // 3. Khởi chạy thiết lập kịch bản và ScrollTrigger
        this.ScreenSetup();
        this.ScreenInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    ScreenSetup() {
        // Chuẩn hóa khoảng cách trượt để hiệu ứng "đều" trên mọi thiết bị
        const isDesktop = window.innerWidth >= 992;
        const yMove = isDesktop ? 40 : 25;

        // 🛠️ KHỞI TẠO TIMELINE ĐI KÈM SCROLLTRIGGER:
        // Giúp khóa hiệu ứng lại, chỉ khi cuộn chuột đến section này mới bắt đầu chạy thong thả
        this.screenTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: this.screenSection, // Kích hoạt khi cuộn tới section màn hình
                start: "top 75%",             // Khi đỉnh section chạm 75% chiều cao màn hình
                toggleActions: "play none none none" // Phát 1 lần duy nhất khi cuộn xuống
            },
            onComplete: () => { this.ShowMarker(); } // Khi chạy xong toàn bộ, gọi hàm hiện điểm Marker
        });

        // Thiết lập trạng thái ẩn giấu ban đầu chuẩn xác
        // Đồng bộ yMove cho tất cả các khối để hiệu ứng trượt vào trông "đều" hơn
        gsap.set(this.mainContent, { opacity: 0, y: yMove });
        gsap.set(this.chargingContent, { opacity: 0, y: yMove });
        gsap.set(this.effectHolder, { opacity: 0, y: yMove });
        gsap.set(this.markerPoint, { autoAlpha: 0 }); // Ẩn điểm marker ban đầu

        /**
         * 🛠️ KỊCH BẢN CHẠY TUẦN TỰ, TỪ TỪ:
         * - duration: Tăng thời gian (Chữ chính: 0.8s, Khung màn hình: 1.2s, Chữ sạc: 0.6s) giúp loang hiệu ứng rất mịn.
         * - ease: "power2.out" tạo gia tốc lướt êm ái, giảm tốc thanh lịch về cuối.
         * - Không dùng tham số thời gian âm, ép Chữ nhảy trước rồi mới tới Ảnh màn hình.
         */
        this.screenTimeline
            .addLabel('anim-start')
            
            // BƯỚC 1: Khối chữ chính nhảy trước - Trượt lên và hiện ra từ từ trong 0.8 giây
            .to(this.mainContent, { 
                duration: 1.0, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            })
            .addLabel('main-content-appear')

            // BƯỚC 2: MÀN HÌNH THEO SAU - Chữ chính hiện xong, khung màn hình mới bắt đầu trượt lên chậm rãi (1.2 giây)
            .to(this.effectHolder, { 
                duration: 1.2,
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            }, "-=0.6") // Gối đầu nhịp nhàng hơn
            .addLabel('effect-holder-appear')

            // BƯỚC 3: THÔNG TIN PHỤ - Khung màn hình lên xong, khối chữ sạc pin phụ mới mờ dần hiện ra từ từ (0.6 giây)
            .to(this.chargingContent, { 
                duration: 0.8, 
                opacity: 1,
                y: 0,
                ease: "power2.out"
            }, "-=0.4");
    }

    ScreenInit() {
        // AN TOÀN: Đăng ký cổng sự kiện lõi hệ thống cũ để tránh gây lỗi logic trang
        if (typeof e3Listener !== 'undefined') {
            e3Listener.on('screen-anim', () => {
                this.screenTimeline.play();
            });
        }

        // ĐÃ XÓA: Lệnh play() mù quáng lúc đầu. 
        // Giờ đây ScrollTrigger sẽ tự canh đúng lúc bạn cuộn mắt nhìn tới section mới phát hiệu ứng!
    }

    ShowMarker() {
        // Điểm đánh dấu thông tin từ từ hiện lên thong thả trong 0.4 giây sau cùng
        gsap.to(this.markerPoint, { duration: 0.4, autoAlpha: 1, ease: "power1.out" });
    }
}