import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class Container {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Định vị section cốp xe dựa theo mã HTML thực tế của bạn
        // Hỗ trợ cả selector feature và class section cũ
        this.containerSection = document.querySelector('.feature[data-feature="trunk"]') || document.querySelector('.section-bike-container');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang hiện tại
        if (!this.containerSection) return;

        // 2. Ánh xạ các phần tử con bằng Vanilla JS
        this.mainContent = this.containerSection.querySelector('.feature__content');
        this.containerImg = this.containerSection.querySelector('.feature__trunk-bike');   
        this.containerInside = this.containerSection.querySelector('.feature__trunk-inside'); 

        // 3. Khởi chạy thiết lập kịch bản chuyển động
        this.ContainerSetup();
        this.ContainerInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    ContainerSetup() {
        // Tính toán khoảng cách trượt theo tỷ lệ màn hình (Giữ nguyên logic của bạn)
        const xOffset = window.innerWidth * 0.01;
        const yOffset = window.innerWidth * 0.01;
        
        // Tọa độ nhích xuống để xe bám sát mép (y dương = xuống dưới)
        const finalY = 40; // Giữ nguyên finalY

        // Thông số mũ bảo hiểm (Cần khớp với SCSS để tránh bị nhảy vị trí)
        const isDesktop = window.innerWidth >= 1600; // Desktop màn hình lớn
        const isLaptop = window.innerWidth >= 1200 && window.innerWidth < 1600; // Laptop
        const isTablet = window.innerWidth < 1200; // Tablet & Mobile (dưới 1200px)

        // Xác định thông số chiếc mũ để khớp với lòng cốp
        const hScale = isLaptop ? 0.68 : (isDesktop ? 0.65 : 0.7); // Scale mũ
        const hX = isLaptop ? -40 : (isDesktop ? -40 : -56.5); // Đồng bộ tọa độ X cho Desktop giống Laptop (-40)
        const hYPercent = isLaptop ? -15 : (isDesktop ? -20 : -12); // Đồng bộ tọa độ Y
        
        // Xác định tỷ lệ scale theo màn hình (khớp với SCSS của bạn)
        const bikeScale = window.innerWidth >= 1200 ? 1.15 : 1.2;

        // Khởi tạo Timeline mới ở trạng thái tạm dừng
        this.ContainerTimeline = gsap.timeline({ paused: true });

        // Đặt trạng thái ẩn giấu ban đầu cho các khối phần tử
        gsap.set(this.mainContent, { opacity: 0, x: xOffset });      
        gsap.set(this.containerImg, { 
            opacity: 0, 
            y: finalY + yOffset, // Bắt đầu từ vị trí cao hơn vị trí đích một chút để trượt xuống
            scale: bikeScale, // Thiết lập scale ngay từ đầu
            transformOrigin: "center bottom" 
        });     
        gsap.set(this.containerInside, { 
            opacity: 0,
            xPercent: hX, // GSAP quản lý xPercent thay cho translateX
            yPercent: hYPercent,
            scale: hScale,
            y: finalY + yOffset,
            transformOrigin: "center bottom"
        });              

        /**
         * CHỈNH SỬA ĐỂ HIỆN RA TỪ TỪ:
         */
        this.ContainerTimeline
            // 1. Khối chữ trượt về vị trí cũ trong 1.5 giây
            .to(this.mainContent, { 
                duration: 1.5, 
                opacity: 1, 
                x: 0,
                ease: "power3.out"
            })
            
            // 2. Khung xe máy hiện hình thong thả
            .to(this.containerImg, {
                duration: 1.5, 
                opacity: 1, 
                y: finalY, // Kết thúc tại vị trí nhích xuống
                scale: bikeScale, // Giữ nguyên scale khi kết thúc animation
                ease: "power3.out"
            }, "-=1.0")
            
            // 3. Đồ vật bên trong cốp xe hiện ra cuối cùng mượt mà
            .to(this.containerInside, {
                duration: 1.2, 
                opacity: 1,
                y: finalY,
                scale: hScale, // Đảm bảo scale được giữ vững
                ease: "power2.out"
            }, "-=0.6");
    }

    ContainerInit() {
        // Tự động phát khi cuộn đến đúng vị trí cốp xe
        ScrollTrigger.create({
            trigger: this.containerSection,
            start: "top 80%",
            once: true,
            onEnter: () => {
                this.ContainerTimeline.play();
            }
        });
    }
}