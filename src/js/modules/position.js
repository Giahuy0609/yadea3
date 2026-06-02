import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Nạp thêm plugin kích hoạt khi cuộn trang

// Bắt buộc phải đăng ký plugin với GSAP 3
gsap.registerPlugin(ScrollTrigger);

export default class PositionSeat {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Tìm thẻ section tư thế lái dựa theo mã HTML của bạn
        this.positionSection = document.querySelector('.page-wrapper .section-driving-position');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang
        if (!this.positionSection) return;

        // 2. Định vị chính xác các phần tử con bằng Vanilla JS
        this.mainContent = this.positionSection.querySelector('.main-content');
        this.effectHolder = this.positionSection.querySelector('.effect-holder');
        this.bikeCore = this.effectHolder.querySelector('.bike-img');
        this.bikeDraw = this.effectHolder.querySelector('.draw-img');

        // 3. Khởi chạy thiết lập kịch bản chuyển động
        this.PositionSetup();
        this.PositionInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    PositionSetup() {
        // Tính toán khoảng cách đẩy trượt theo tỷ lệ màn hình
        const yOffsetContent = window.innerWidth * 0.02;
        const xOffsetBike = window.innerWidth * 0.03;

        // 🛠️ KHỞI TẠO TIMELINE ĐI KÈM SCROLLTRIGGER:
        // Không để paused: true nữa, giao việc kích hoạt cho ScrollTrigger điều khiển
        this.PositionTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: this.positionSection, // Tâm điểm kích hoạt là khi nhìn thấy section này
                start: "top 75%",             // Khi đỉnh của section chạm vào 75% chiều cao màn hình (vừa cuộn tới)
                toggleActions: "play none none none" // Chỉ tự động phát 1 lần duy nhất khi cuộn xuống
            }
        });

        // Đặt trạng thái ban đầu chuẩn xác
        gsap.set(this.mainContent, { opacity: 0, y: yOffsetContent }); 
        gsap.set(this.effectHolder, { opacity: 1 });                  
        gsap.set(this.bikeCore, { opacity: 0, x: xOffsetBike });       
        gsap.set(this.bikeDraw, { opacity: 0 });                       

        // KỊCH BẢN CHẠY TUẦN TỰ TỪ TỪ (Giữ nguyên nhịp điệu bạn muốn):
        this.PositionTimeline
            .addLabel('anim-start')
            
            // BƯỚC 1: Khối chữ nhảy trước - Trượt lên và hiện ra từ từ trong 0.8 giây
            .to(this.mainContent, { 
                duration: 0.8, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            })
            .addLabel('main-content-appear')

            // BƯỚC 2: ẢNH THEO SAU - Chữ chạy xong hoàn toàn, xe thật mới bắt đầu lướt vào (trong 0.9 giây)
            .to(this.bikeCore, { 
                duration: 0.9, 
                opacity: 1, 
                x: 0, 
                ease: "power2.out" 
            }) 
            .addLabel('bike-appear')

            // BƯỚC 3: HIỆU ỨNG TỈ LỆ VÀNG - Xe vào vị trí, nghỉ 0.2s rồi loang nét vẽ trong 1.2 giây
            .to(this.bikeCore, { 
                duration: 1.2, 
                opacity: 0.5, 
                ease: "power2.out" 
            }, "+=0.2") 
            
            .to(this.bikeDraw, { 
                duration: 1.2, 
                opacity: 1, 
                ease: "power2.out" 
            }, "-=1.2"); 
    }

    PositionInit() {
        // AN TOÀN: Đăng ký cổng sự kiện lõi hệ thống cũ để tránh lỗi logic
        if (typeof e3Listener !== 'undefined') {
            e3Listener.on('position-seat-anim', () => {
                this.PositionTimeline.play();
            });
        }
        
        // 🛠️ XÓA BỎ LỆNH: this.PositionTimeline.play() tự động lúc đầu.
        // Giờ đây ScrollTrigger sẽ tự quản lý, cứ lướt chuột tới đâu hiệu ứng mượt mà tới đó!
    }
}