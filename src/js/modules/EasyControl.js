import { gsap } from "gsap";

export default class EasyControl {
    constructor() {
        this.section = document.querySelector(".section-easy-control");

        if (!this.section) return;

        this.effectHolder = this.section.querySelector(".effect-holder");
        this.descriptionHolder = this.section.querySelector(".description-holder");
        this.arrowHolder = this.section.querySelector(".arrow-control-holder");

        this.btnLeft = this.section.querySelector(".to-control-left");
        this.btnRight = this.section.querySelector(".to-control-right");

        this.items = this.section.querySelectorAll(".description-item");

        if (!this.effectHolder ||
            !this.descriptionHolder ||
            !this.arrowHolder ||
            !this.btnLeft ||
            !this.btnRight) {
            return;
        }

        this.currentStage = 0;

        this.init();
    }

    init() {
        this.resetState();

        this.btnRight.addEventListener("click", () => {
            if (window.innerWidth <= 991) this.goRight();
        });

        this.btnLeft.addEventListener("click", () => {
            if (window.innerWidth <= 991) this.goLeft();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 991) {
                gsap.set(this.effectHolder, { x: 0 });
                gsap.set(this.descriptionHolder, { x: 0 });
                // Đóng các thông tin khi quay về màn hình desktop
                this.items.forEach(i => i.classList.remove("is-active"));
            }
        });
    }

    resetState() {
        this.currentStage = 0;

        gsap.set(this.effectHolder, {
            x: 0
        });

        gsap.set(this.descriptionHolder, {
            x: 0
        });

        this.arrowHolder.classList.remove("stage-right");
        this.arrowHolder.classList.add("stage-left");
    }

    goRight() {
        if (this.currentStage === 1) return;

        this.currentStage = 1;

        gsap.to(this.effectHolder, {
            x: "-100vw",
            duration: 0.6,
            ease: "power2.out"
        });

        gsap.to(this.descriptionHolder, {
            x: "-100vw",
            duration: 0.6,
            ease: "power2.out"
        });

        this.arrowHolder.classList.remove("stage-left");
        this.arrowHolder.classList.add("stage-right");
    }

    goLeft() {
        if (this.currentStage === 0) return;

        this.currentStage = 0;

        gsap.to(this.effectHolder, {
            x: 0,
            duration: 0.6,
            ease: "power2.out"
        });

        gsap.to(this.descriptionHolder, {
            x: 0,
            duration: 0.6,
            ease: "power2.out"
        });

        this.arrowHolder.classList.remove("stage-right");
        this.arrowHolder.classList.add("stage-left");
    }
}