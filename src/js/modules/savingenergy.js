import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class SavingEnergy {
    /* ===================================
     * CONSTRUCTOR
     * =================================== */
    constructor() {
        // 1. Khối 1
        this.savingEnergy1 = document.querySelector('.page-wrapper .section-saving-energy');
        if (this.savingEnergy1) {
            this.mainContent1     = this.savingEnergy1.querySelector('.main-content');
            this.bikeImage        = this.savingEnergy1.querySelector('.effect-holder');
            this.backgroundHolder = this.savingEnergy1.querySelector('.background-holder');
            this._prepareGPU([this.mainContent1, this.bikeImage, this.backgroundHolder]);
            this.SavingEnergy1Setup();
        }

        // 2. Khối 2
        this.savingEnergy2 = document.querySelector('.page-wrapper .section-saving-energy-2');
        if (this.savingEnergy2) {
            this.mainContent2        = this.savingEnergy2.querySelector('.main-content');
            this.savingEnergyGallery = this.savingEnergy2.querySelector('.saving-energy-feature');
            this._prepareGPU([this.mainContent2, this.savingEnergyGallery]);
            this.SavingEnergy2Setup();
        }

        this.bindEvents();
    }

    /* ===================================
     * GPU LAYER
     * =================================== */
    _prepareGPU(elements) {
        elements.forEach(el => {
            if (el) el.style.willChange = 'transform, opacity';
        });
    }

    /* ===================================
     * EVENTS
     * =================================== */
    bindEvents() {
        if (typeof e3Listener !== 'undefined') {
            e3Listener.on('saving-energy-anim',   () => this.saving1Animation?.play());
            e3Listener.on('saving-energy-2-anim', () => this.saving2Animation?.play());
        }
    }

    /* ===================================
     * BLOCK 1
     * =================================== */
    SavingEnergy1Setup() {
        const isDesktop      = window.innerWidth >= 992;
        const xOffsetBike    = isDesktop ? window.innerWidth * 0.1 : 20; // Giảm offset trên desktop để tránh dính lề trái quá sâu
        const yOffsetContent = window.innerWidth * 0.02;

        // Đảm bảo nền của section cha luôn là màu cam để không bao giờ lộ màu trắng bên dưới
        this.savingEnergy1.style.backgroundColor = '#f7ad84';

        // Trạng thái ban đầu: Desktop ẩn hẳn, Mobile hiện mờ để tránh cảm giác bị "mất" ảnh
        gsap.set(this.mainContent1, { opacity: 0, y: yOffsetContent, force3D: true });
        gsap.set(this.bikeImage, { 
            opacity: isDesktop ? 0 : 0.2, 
            x: -xOffsetBike, 
            force3D: true 
        });

        if (isDesktop && this.backgroundHolder) {
            // Tạo wrapper clip bọc ngoài background-holder
            // Wrapper này overflow:hidden để holder không tràn ra ngoài section
            // Wrapper = đúng kích thước section, đứng yên
            const clipWrapper = document.createElement('div');
            clipWrapper.style.cssText = `
                position: absolute;
                top: -2px; 
                left: 0;
                width: 100%;
                height: calc(100% + 4px); 
                overflow: hidden;
                z-index: 3;
                pointer-events: none;
                background: linear-gradient(to right, #fab584, #f7ad84);
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                outline: 1px solid transparent;
            `;

            // Chuyển background-holder vào trong wrapper
            this.backgroundHolder.parentNode.insertBefore(clipWrapper, this.backgroundHolder);
            clipWrapper.appendChild(this.backgroundHolder);

            // Reset holder về top:0 trong wrapper
            this.backgroundHolder.style.position = 'absolute';
            this.backgroundHolder.style.top = '-2px'; 
            this.backgroundHolder.style.left = '0';
            this.backgroundHolder.style.width = '100%';
            this.backgroundHolder.style.height = 'calc(100% + 20px)'; // Tăng thêm buffer
            this.backgroundHolder.style.zIndex = '1';

            gsap.set(this.backgroundHolder, { y: 0, force3D: true });

            this.clipWrapper = clipWrapper;
        } else if (!isDesktop && this.backgroundHolder) {
            // FIX RESPONSIVE: Ẩn holder trên mobile để không che ảnh xe
            this.backgroundHolder.style.display = 'none';
        }

        this.saving1Animation = gsap.timeline({
            paused: true,
            onComplete: () => {
                [this.mainContent1, this.bikeImage, this.backgroundHolder].forEach(el => {
                    if (el) el.style.willChange = 'auto';
                });
            }
        });

        ScrollTrigger.create({
            trigger: this.savingEnergy1,
            start: isDesktop ? 'top 75%' : 'top 85%', // Trên mobile kích hoạt sớm hơn
            once: true,
            onEnter: () => this.saving1Animation.play()
        });

        // 1. background-holder trượt XUỐNG trong wrapper (bị clip, không tràn ra ngoài)
        //    Section gốc cùng màu cam → liền mạch, không khoảng trắng
        //    Đường chéo ::after vẫn hiển thị vì wrapper chỉ clip đúng boundary section
        if (isDesktop && this.backgroundHolder) {
            this.saving1Animation.to(this.backgroundHolder, {
                duration: 1.2,
                y: () => this.savingEnergy1.offsetHeight + 10, // Chạy quá một chút để thoát hẳn
                ease: 'power2.inOut',
                force3D: true
            });
        }

        // 2. Chữ hiện — gối đầu 0.3s trước khi holder xong
        this.saving1Animation.to(this.mainContent1, {
            duration: 0.85,
            opacity: 1,
            y: 0,
            ease: 'power3.out',
            force3D: true
        }, '-=0.3');

        // 3. Xe trượt vào — gối đầu 0.5s
        this.saving1Animation.to(this.bikeImage, {
            duration: 1.0,
            opacity: 1,
            x: 0,
            ease: 'power3.out',
            force3D: true
        }, '-=0.5');
    }

    /* ===================================
     * BLOCK 2
     * =================================== */
    SavingEnergy2Setup() {
        const yOffsetContent = window.innerWidth * 0.02;
        const yOffsetGallery = window.innerWidth * 0.04;

        gsap.set(this.mainContent2,        { opacity: 0, y: yOffsetContent, force3D: true });
        gsap.set(this.savingEnergyGallery, { opacity: 0, y: yOffsetGallery, force3D: true });

        this.saving2Animation = gsap.timeline({
            paused: true,
            onComplete: () => {
                [this.mainContent2, this.savingEnergyGallery].forEach(el => {
                    if (el) el.style.willChange = 'auto';
                });
            }
        });

        ScrollTrigger.create({
            trigger: this.savingEnergy2,
            start: 'top 75%',
            once: true,
            onEnter: () => this.saving2Animation.play()
        });

        this.saving2Animation.to(this.mainContent2, {
            duration: 0.85,
            opacity: 1,
            y: 0,
            ease: 'power3.out',
            force3D: true
        });

        this.saving2Animation.to(this.savingEnergyGallery, {
            duration: 0.9,
            opacity: 1,
            y: 0,
            ease: 'power3.out',
            force3D: true
        }, '-=0.3');
    }
}