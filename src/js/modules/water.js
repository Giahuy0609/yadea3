import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class WaterResistance {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Tìm thẻ section chống nước dựa theo mã HTML thực tế bạn vừa gửi
        this.waterSection = document.querySelector('.page-wrapper .section-water-resistance');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang
        if (!this.waterSection) return;

        // 2. Định vị chính xác các phần tử con bằng Vanilla JS (Đã sửa class chữ cho khớp HTML)
        this.waterMainContent = this.waterSection.querySelector('.main-content');
        this.waterLayer1 = this.waterSection.querySelector('.effect-holder .front-water');
        this.waterLayer2 = this.waterSection.querySelector('.effect-holder .back-water');
        this.bikeLayer = this.waterSection.querySelector('.effect-holder .bike-holder');

        // 3. Khởi chạy thiết lập kịch bản chuyển động
        this.WaterResistanceSetup();
        this.WaterResistanceInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    WaterResistanceSetup() {
        // Tính toán khoảng cách đẩy lệch theo tỷ lệ màn hình (Giữ nguyên tỷ lệ gốc)
        const yOffsetContent = window.innerWidth * 0.05;
        const yOffsetWater = window.innerWidth * 0.12;
        const xOffsetBike = window.innerWidth * 0.05;

        // Khởi tạo Timeline mới ở trạng thái tạm dừng theo chuẩn GSAP 3
        this.WaterTimeline = gsap.timeline({ paused: true });

        // Thiết lập trạng thái ẩn giấu ban đầu
        gsap.set(this.waterMainContent, { opacity: 0, y: yOffsetContent });
        gsap.set([this.waterLayer1, this.waterLayer2], { opacity: 0, y: yOffsetWater });
        gsap.set(this.bikeLayer, { opacity: 0, x: xOffsetBike });

        /**
         * ĐIỀU CHỈNH ĐỂ HIỆN RA TỪ TỪ:
         * - duration: Kéo dài thời gian (Chữ: 0.8s, Xe: 1.0s, Các lớp nước: 2.2s và 1.9s) giúp hiệu ứng diễn ra thong thả.
         * - ease: "power2.out" tạo gia tốc trượt và dâng nước mượt mà, phanh nhẹ nhàng về cuối.
         * - position parameters: Sắp xếp các khoảng gối đầu đan xen nhau nhịp nhàng theo thứ tự Chữ -> Xe -> Nước.
         */
        this.WaterTimeline
            .addLabel('water-start')
            
            // 1. Khối chữ trượt lên và hiện ra từ từ trong 0.8 giây
            .to(this.waterMainContent, { 
                duration: 0.8, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            })
            .addLabel('content-appear')

            // 2. Bánh xe trượt nhẹ từ phải qua từ từ trong 1.0 giây (chạy sớm 0.3s)
            .to(this.bikeLayer, { 
                duration: 1.0, 
                opacity: 1, 
                x: 0, 
                ease: "power2.out" 
            }, "-=0.3")
            .addLabel('bike-appear')

            // 3. Lớp nước phía trước dâng lên chậm rãi từ dưới trong 2.2 giây để thấy rõ làn sóng
            .to(this.waterLayer1, { 
                duration: 2.2, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            }, "-=0.4") 

            // 4. Lớp nước phía sau dâng lên thong thả trong 1.9 giây (chạy sau lớp trước một nhịp tạo độ sâu)
            .to(this.waterLayer2, { 
                duration: 1.9, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            }, "-=1.7") 
            
            .addLabel('water-appear');
    }

    WaterResistanceInit() {
        // Chỉ dâng nước khi section xuất hiện trong tầm mắt
        ScrollTrigger.create({
            trigger: this.waterSection,
            start: "top 80%",
            once: true,
            onEnter: () => {
                this.WaterTimeline.play();
            }
        });
    }
}