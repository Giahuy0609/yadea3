import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class Protection {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        this.bindEvents();
    }

    /* ===================================
     * EVENTS
     * =================================== */
    bindEvents() {
        this.protectionSetup();
        this.protectionInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    protectionSetup() {
        // Nhắm vào section chính
        this.protectionSection = document.querySelector('.section-protection');
        if (!this.protectionSection) return; // Bảo vệ code nếu không tồn tại section này

        // Chọn các phần tử con theo cấu trúc SCSS của bạn
        this.header = this.protectionSection.querySelector('.protection-header');
        this.protectionItems = this.protectionSection.querySelectorAll('.protection-item'); // Lấy danh sách các card

        // Thiết lập trạng thái ẩn ban đầu giống class Features
        if (this.header) {
            gsap.set(this.header, { opacity: 0, y: window.innerWidth * 0.02 });
        }
        
        if (this.protectionItems.length > 0) {
            gsap.set(this.protectionItems, { opacity: 0, y: window.innerWidth * 0.03 });
        }

        // Khởi tạo Timeline cho phần Protection
        this.protectionTimeline = gsap.timeline({ paused: true });

        // 1. Chạy hiệu ứng cho phần Header trước
        if (this.header) {
            this.protectionTimeline.to(this.header, {
                duration: 0.5,
                opacity: 1,
                y: 0,
                ease: "power1.out"
            });
        }

        // 2. Chạy hiệu ứng cho các Card nối tiếp ngay sau đó (-=0.1)
        if (this.protectionItems.length > 0) {
            this.protectionTimeline.to(this.protectionItems, {
                duration: 0.75,
                opacity: 1,
                y: 0,
                stagger: 0.15, // Tạo độ trễ 0.15s giữa các card giúp hiệu ứng mượt hơn
                ease: "power1.out"
            }, '-=0.1');
        }
    }

    protectionInit() {
        // Sử dụng ScrollTrigger để tự động kích hoạt khi cuộn đến section
        ScrollTrigger.create({
            trigger: this.protectionSection,
            start: "top 80%", // Kích hoạt khi đầu section chạm 80% màn hình
            once: true,       // Chỉ chạy một lần duy nhất
            onEnter: () => {
                this.protectionTimeline.play();
            }
        });
    }
}