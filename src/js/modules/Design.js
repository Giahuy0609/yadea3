import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class DesignAnimation {
    constructor() {
        // 1. Tìm thẻ section intro dựa theo HTML thực tế của bạn
        // Hỗ trợ cả .intro và .section-design-intro
        this.designSection = document.querySelector('.intro') || document.querySelector('.section-design-intro');
        
        // Chốt chặn an toàn: Nếu trang này không có section intro, dừng lại ngay để tránh lỗi
        if (!this.designSection) return;

        // 2. Định vị các phần tử con bằng Vanilla JS (Thay cho jQuery .find)
        this.mainContent = this.designSection.querySelector('.intro__content');
        this.imageList = this.designSection.querySelector('.intro__gallery');

        // 3. Khởi chạy thiết lập kịch bản và kích hoạt
        this.setupTimeline();
        this.bindEvents();
    }

    setupTimeline() {
        // Tính toán khoảng cách trượt lên (1% chiều rộng màn hình)
        const yOffset = window.innerWidth * 0.01;

        // Khởi tạo Timeline mới ở trạng thái tạm dừng
        this.tl = gsap.timeline({ paused: true });

        // Đặt trạng thái ẩn giấu ban đầu cho các phần tử
        gsap.set(this.mainContent, { opacity: 0 }); // Chữ ẩn tại chỗ
        gsap.set(this.imageList, { opacity: 0, y: yOffset }); // Khối ảnh ẩn và đẩy nhẹ xuống dưới

        /**
         * CHỈNH SỬA ĐỂ HIỆN RA TỪ TỪ:
         */
        this.tl
            // 1. Khối chữ mờ dần hiện lên trong 1.5 giây
            .to(this.mainContent, { 
                duration: 1.5, 
                opacity: 1, 
                ease: "power3.out" 
            })
            // 2. Khối ảnh trượt ngược lên vị trí gốc thong thả
            .to(this.imageList, { 
                duration: 1.5, 
                opacity: 1, 
                y: 0, 
                ease: "power3.out" 
            }, "-=0.8");
    }

    bindEvents() {
        // Kích hoạt khi cuộn đến section Design
        ScrollTrigger.create({
            trigger: this.designSection,
            start: "top 80%", // Chạy khi đầu section chạm 80% màn hình
            once: true,
            onEnter: () => {
                this.tl.play();
            }
        });
    }
}