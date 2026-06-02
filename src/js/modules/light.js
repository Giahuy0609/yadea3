import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class LightAnimation {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Tìm thẻ section đèn LED dựa theo HTML thực tế của bạn
        this.lightSection = document.querySelector('.page-wrapper .feature[data-feature="led"]');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang
        if (!this.lightSection) return;

        // 2. Định vị các phần tử con bằng Vanilla JS
        this.mainContent = this.lightSection.querySelector('.feature__content');
        this.lightBg = this.lightSection.querySelector('.feature__img-base');         // Ảnh xe gốc
        this.lightLedEffect = this.lightSection.querySelector('.feature__img-effect'); // Ảnh tia sáng LED

        // 3. Khởi chạy thiết lập kịch bản chuyển động
        this.LightSectionSetup();
        this.LightSectionInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    LightSectionSetup() {
        // Tính toán khoảng cách trượt theo tỷ lệ màn hình (1% chiều rộng)
        const xOffset = window.innerWidth * 0.01;
        const isDesktop = window.innerWidth >= 992;

        // Khởi tạo Timeline mới ở trạng thái tạm dừng, lặp lại bằng hàm LightRepeat
        this.LightTimeline = gsap.timeline({ 
            paused: true, 
            onComplete: () => { this.LightRepeat(); } 
        });

        // ĐẶT TRẠNG THÁI TẮT ĐÈN (SIÊU TỐI):
        // Giảm brightness xuống 0 (đen hoàn toàn) và ép thêm opacity của xe xuống 0.15 
        // để tạo hiệu ứng chiếc xe chìm hoàn toàn vào bóng tối của background #111719
        gsap.set(this.mainContent, { opacity: 0, x: xOffset });
        gsap.set(this.lightBg, { 
            opacity: isDesktop ? 0.2 : 0.5,
            filter: isDesktop ? 'brightness(0.1) contrast(1.2)' : 'brightness(0.4) contrast(1.1)', 
            webkitFilter: isDesktop ? 'brightness(0.1) contrast(1.2)' : 'brightness(0.4) contrast(1.1)' 
        });
        gsap.set(this.lightLedEffect, { opacity: 0 });

        // KỊCH BẢN HIỆN TỪ TỪ VÀ BỪNG SÁNG RỰC RỠ:
        this.LightTimeline
            // 1. Khối chữ trượt vào và hiện ra từ từ trong 0.8 giây
            .to(this.mainContent, { 
                duration: 0.8, 
                opacity: 1, 
                x: 0, 
                ease: "power2.out" 
            })
            
            // Đặt nhãn vị trí (Label) để phục vụ vòng lặp nhấp nháy đèn
            .addLabel('light-effect')

            // 2. BẬT ĐÈN TỪ TỪ: Chiếc xe từ trạng thái đen ngòm (opacity 0.15, brightness 0) 
            // sẽ bừng sáng lên rực rỡ (opacity 1, brightness 1) trong 1.2 giây để hiệu ứng cực mịn.
            .to(this.lightBg, {
                duration: 1.2,
                opacity: 1,
                filter: 'brightness(1) contrast(1)',
                webkitFilter: 'brightness(1) contrast(1)',
                ease: "power2.out"
            }, "-=0.3") // Chạy gối đầu sớm hơn khi chữ chưa kết thúc hoàn toàn
            
            // 3. ĐÈN LED PHÁT SÁNG: Đèn LED xanh bừng lên đồng thời (duration 0.8s) tạo điểm nhấn
            .to(this.lightLedEffect, {
                duration: 0.8,
                opacity: 1,
                ease: "power1.out"
            }, "-=1.0") // Đan xen mượt mà vào quá trình xe đang sáng lên
            
            // Đặt nhãn kết thúc vòng lặp
            .addLabel('light-end');
    }

    LightSectionInit() {
        // Chờ người dùng lướt tới mới bừng sáng đèn
        ScrollTrigger.create({
            trigger: this.lightSection,
            start: window.innerWidth >= 992 ? "top 80%" : "top 92%",
            once: true,
            onEnter: () => {
                this.LightTimeline.play();
            }
        });
    }

    LightRepeat() {
        // Hàm xử lý vòng lặp nhấp nháy tắt/bật đèn
        // Đèn sẽ từ từ tắt đi (trở về trạng thái siêu tối đen ngòm ban đầu) sau 3 giây.
        this.LightTimeline.tweenFromTo('light-end', 'light-effect', {
            delay: 3,
            onComplete: () => {
                setTimeout(() => {
                    this.LightTimeline.play('light-effect');
                }, 800);
            }
        });
    }
}