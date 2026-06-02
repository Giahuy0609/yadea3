import { gsap } from "gsap"; 
import { ScrollTrigger } from "gsap/ScrollTrigger"; 

// Bắt buộc đăng ký plugin ScrollTrigger với GSAP 3
gsap.registerPlugin(ScrollTrigger);

export default class AntiThiefAnimation {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // Tỷ lệ khoảng cách di chuyển bóng Parallax (Giữ nguyên logic tính toán của bạn)
        this.PARALLAX_DISTANCE = 18 * window.innerWidth / 1920;

        // 1. Tìm thẻ section chống trộm dựa theo mã HTML của bạn
        this.antiThiefSection = document.querySelector('.page-wrapper .section-anti-thief');
        
        // Chốt chặn an toàn: Dừng hàm ngay nếu không tồn tại section này trên trang hiện tại
        if (!this.antiThiefSection) return;

        // 2. Định vị chính xác các phần tử con bằng Vanilla JS (Thay thế hoàn toàn cho jQuery)
        this.mainContent = this.antiThiefSection.querySelector('.main-content');
        this.effectHolder = this.antiThiefSection.querySelector('.effect-holder');

        // Khối ảnh xe và 2 lớp bóng đổ
        this.bikeHolder = this.effectHolder.querySelector('.bike-img');
        this.bikeShadow1 = this.bikeHolder.querySelector('.shadow-1');
        this.bikeShadow2 = this.bikeHolder.querySelector('.shadow-2');

        // Các thành phần hiệu ứng đèn, chuông, sóng âm thanh
        this.bikeBacklight = this.effectHolder.querySelector('.light-img');
        this.bellImg = this.effectHolder.querySelector('.ring-img .bell');
        this.bellWaveImg = this.effectHolder.querySelector('.ring-img .wave');
        this.soundImg1 = this.effectHolder.querySelector('.sound-img.sound-1');
        this.soundImg2 = this.effectHolder.querySelector('.sound-img.sound-2');

        // 3. Khởi chạy thiết lập cấu hình
        this.AntiThiefSetup();
        this.AntiThiefInit();
    }

    /* ===================================
     * METHODS
     * =================================== */
    AntiThiefSetup() {
        // Tính toán khoảng cách đẩy lệch ban đầu theo tỷ lệ màn hình
        const yOffsetContent = window.innerWidth * 0.02;
        const xOffsetHolder = window.innerWidth * 0.05;

        // 🛠️ KHỞI TẠO TIMELINE ĐI KÈM SCROLLTRIGGER:
        // Khóa hiệu ứng lại, khi cuộn chuột nhìn thấy section mới phát chuyển động thong thả
        this.appearTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: this.antiThiefSection,
                start: "top 75%", // Kích hoạt khi section chạm 75% chiều cao màn hình
                toggleActions: "play none none none"
            },
            onComplete: () => {
                // Sau khi chữ và ảnh hiện ra hoàn chỉnh, mới bắt đầu chạy hiệu ứng bóng và chuông rung
                if (window.innerWidth > 768) {
                    this.DoShadowParallax();
                } else {
                    gsap.to(this.bikeShadow1, { duration: 0.5, opacity: 1, x: 8, y: 10 });
                    gsap.to(this.bikeShadow2, { duration: 0.5, opacity: 1, x: -10, y: -10 });
                }
                this.DoAntiThieftAnimation();
            }
        });

        // Đặt trạng thái tàng hình ban đầu chuẩn xác
        gsap.set(this.mainContent, { opacity: 0, y: yOffsetContent });
        gsap.set(this.effectHolder, { opacity: 0, x: -xOffsetHolder });
        gsap.set([this.bikeShadow1, this.bikeShadow2], { opacity: 0 });
        gsap.set([
            this.bikeBacklight,
            this.bellImg,
            this.bellWaveImg,
            this.soundImg1,
            this.soundImg2
        ], { opacity: 0 });

        /**
         * 🛠️ KỊCH BẢN CHẠY TUẦN TỰ, TỪ TỪ:
         * - duration: Tăng lên giúp chữ loang ra thong thả (0.8s), sau đó khối xe mới lướt ra (0.9s).
         * - Không dùng tham số thời gian âm, ép Chữ nhảy xong xuôi mới đến lượt Ảnh.
         */
        this.appearTimeline
            // BƯỚC 1: Khối chữ nhảy trước từ từ
            .to(this.mainContent, { 
                duration: 0.8, 
                opacity: 1, 
                y: 0, 
                ease: "power2.out" 
            })
            // BƯỚC 2: Khối ảnh xe theo sau - lướt từ trái qua chậm rãi
            .to(this.effectHolder, { 
                duration: 0.9, 
                opacity: 1, 
                x: 0, 
                ease: "power2.out" 
            });
    }

    AntiThiefInit() {
        // AN TOÀN: Giữ cổng kết nối sự kiện hệ thống cũ nếu có
        if (typeof e3Listener !== 'undefined') {
            e3Listener.on('anti-thief-anim', () => {
                this.appearTimeline.play();
            });
        }
    }

    DoShadowParallax() {
        // Hiệu ứng bóng đổ di chuyển mượt mà ban đầu
        gsap.to(this.bikeShadow1, { duration: 0.5, opacity: 1, x: 15, y: 18 });
        gsap.to(this.bikeShadow2, { 
            duration: 0.5, 
            opacity: 1, 
            x: -17, 
            y: -18,
            onComplete: () => {
                if (window.innerWidth > 767) {
                    // Lắng nghe sự kiện chuột di chuyển (MouseMove) bằng JS thuần thay cho jQuery
                    this.antiThiefSection.addEventListener('mousemove', (e) => {
                        const sectionWidth = this.antiThiefSection.offsetWidth;
                        const sectionHeight = this.antiThiefSection.offsetHeight;

                        const coreData = {
                            offsetX: e.clientX,
                            offsetY: e.clientY,
                            core: { x: sectionWidth / 2, y: sectionHeight / 2 }
                        };

                        const calculatedData = {
                            xMove: this.PARALLAX_DISTANCE * (coreData.offsetX - coreData.core.x) / coreData.core.x,
                            yMove: this.PARALLAX_DISTANCE * (coreData.offsetY - coreData.core.y) / coreData.core.y
                        };

                        // Cập nhật tọa độ bóng mượt mà đuổi theo chuột bằng GSAP 3
                        gsap.to(this.bikeShadow1, { duration: 0.5, x: -calculatedData.xMove, y: -calculatedData.yMove, ease: "power1.out" });
                        gsap.to(this.bikeShadow2, { duration: 0.5, x: calculatedData.xMove, y: calculatedData.yMove, ease: "power1.out" });
                    });
                }
            }
        });
    }

    DoAntiThieftAnimation() {
        // Vòng lặp vô hạn hệ thống chuông báo động nhấp nháy, rung lắc (repeat: -1)
        this.antiThiefTimeline = gsap.timeline({ repeat: -1, repeatDelay: 2 });
        
        this.antiThiefTimeline
            // Hiện chuông và đèn hậu lên
            .to([this.bellImg, this.bikeBacklight], { duration: 0.5, opacity: 1 })
            
            // Nhịp 1: Rung chuông sang phải, sóng âm loang nhẹ
            .to(this.bellImg, { duration: 0.1, rotation: '12deg', transformOrigin: '50% 0%' }, "+=0")
            .to(this.bellWaveImg, { duration: 0.1, scale: 1.05, ease: "none", opacity: 1 }, "<")
            .fromTo(this.soundImg1, { opacity: 0, scale: 0.75, x: 3, y: 8 }, { duration: 0.1, opacity: 0.25, scale: 0.85, x: 1, y: 3, ease: "none" }, "<")
            .fromTo(this.soundImg2, { opacity: 0, scale: 0.75, x: -3, y: 8 }, { duration: 0.1, opacity: 0.25, scale: 0.85, x: 1, y: 3, ease: "none" }, "<")

            // Nhịp 2: Giật chuông ngược sang trái, sóng âm to ra
            .to(this.bellImg, { duration: 0.1, rotation: '-12deg', transformOrigin: '50% 0%' })
            .to(this.bellWaveImg, { duration: 0.1, scale: 1.1, ease: "none", opacity: 1 }, "<")
            .to(this.soundImg1, { duration: 0.1, opacity: 0.5, scale: 0.95, x: -2, y: -2, ease: "none" }, "<")
            .to(this.soundImg2, { duration: 0.1, opacity: 0.5, scale: 0.95, x: 2, y: -2, ease: "none" }, "<")

            // Nhịp 3: Trả chuông về phải nhẹ hơn, sóng âm đạt đỉnh cực đại
            .to(this.bellImg, { duration: 0.1, rotation: '6deg', transformOrigin: '50% 0%' })
            .to(this.bellWaveImg, { duration: 0.1, scale: 1.13, ease: "none", opacity: 0.5 }, "<")
            .to(this.soundImg1, { duration: 0.1, opacity: 1, scale: 1.05, x: -5, y: -9, ease: "none" }, "<")
            .to(this.soundImg2, { duration: 0.1, opacity: 1, scale: 1.05, x: 5, y: -9, ease: "none" }, "<")

            // Nhịp 4: Giật chuông sang trái nhẹ, sóng âm biến mất dần
            .to(this.bellImg, { duration: 0.1, rotation: '-6deg', transformOrigin: '50% 0%' })
            .to(this.bellWaveImg, { duration: 0.1, scale: 1.16, ease: "none", opacity: 0 }, "<")
            .to(this.soundImg1, { duration: 0.15, opacity: 0, scale: 1.12, x: -10, y: -14, ease: "none" }, "<")
            .to(this.soundImg2, { duration: 0.15, opacity: 0, scale: 1.12, x: 10, y: -14, ease: "none" }, "<")

            // Nhịp 5: Trả cái chuông về vị trí cân bằng đứng im (0 độ)
            .to(this.bellImg, { duration: 0.05, rotation: '0deg', transformOrigin: '50% 0%' })

            // Nhịp 6: Ẩn toàn bộ hệ thống chuông và đèn, chờ 2 giây (repeatDelay) lặp lại
            .to([this.bellImg, this.bikeBacklight], { duration: 0.5, opacity: 0, delay: 0.75 });
    }
}