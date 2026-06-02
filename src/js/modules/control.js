import $ from "jquery";

import { gsap, Power1 } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class Control {

    /* =========================================
     * CONSTRUCTOR
     * ========================================= */
    constructor() {

        this.bindEvents();

    }

    /* =========================================
     * EVENTS
     * ========================================= */
    bindEvents() {

        this.ControlSetup();
        this.ControlInit();

    }

    /* =========================================
     * SETUP
     * ========================================= */
    ControlSetup() {

        this.$controlArea =
            $('.section-easy-control');

        if (!this.$controlArea.length) return;

        this.$mainContent =
            this.$controlArea.find('.main-content');

        this.$bikeImage =
            this.$controlArea.find('.img-holder');

        this.$leftMark =
            this.$controlArea.find(
                '.description-item.item-2'
            );

        this.$rightMark =
            this.$controlArea.find(
                '.description-item.item-1'
            );

        /* ===============================
         * INITIAL STATE
         * =============================== */

        gsap.set(this.$mainContent, {
            opacity: 0,
            y: 40
        });

        gsap.set(this.$bikeImage, {
            opacity: 0,
            y: 80
        });

        gsap.set(
            [this.$leftMark, this.$rightMark],
            {
                opacity: 0,
                y: 20
            }
        );

        /* ===============================
         * TIMELINE
         * =============================== */

        this.controlDesktopTimeline = gsap.timeline({
            paused: true,

            onComplete: () => {

                if (window.innerWidth <= 992) {

                    this.SetupMobileEffect();

                }

            }
        });

        this.controlDesktopTimeline.add('anim-start');

        this.controlDesktopTimeline.to(
            this.$mainContent,
            {
                duration: 1.5,
                opacity: 1,
                y: 0,
                ease: "power3.out"
            }
        );

        this.controlDesktopTimeline.to(
            this.$bikeImage,
            {
                duration: 1.8,
                opacity: 1,
                y: 0,
                ease: "power3.out"
            },
            '-=1.0'
        );

        this.controlDesktopTimeline.to(
            [this.$leftMark, this.$rightMark],
            {
                duration: 0.5,
                opacity: 1,
                y: 0,
                stagger: 0.12,
                ease: Power1.easeOut
            },
            '-=0.35'
        );

        this.controlDesktopTimeline.add('anim-end');

    }

    /* =========================================
     * INIT
     * ========================================= */
    ControlInit() {

        ScrollTrigger.create({

            trigger: '.section-easy-control',

            start: 'top 70%',

            once: true,

            onEnter: () => {

                this.controlDesktopTimeline.play();

            }

        });

    }

    /* =========================================
     * MOBILE EFFECT
     * ========================================= */
    SetupMobileEffect() {

        this.currentState = 'stage-left';

        this.$controlHolder =
            $('.section-easy-control .arrow-control-holder');

        this.$toRightSide =
            this.$controlHolder.find('.to-control-right');

        this.$toLeftSide =
            this.$controlHolder.find('.to-control-left');

        this.$effectHolder =
            $('.section-easy-control .effect-holder');

        this.$detailHolder =
            $('.section-easy-control .description-holder');

        this.allowToggle = true;

        const distanceToMove =
            this.$controlHolder.width();

        /* =====================================
         * GO RIGHT
         * ===================================== */
        this.$toRightSide.on('click', () => {

            if (
                !this.allowToggle ||
                this.currentState !== 'stage-left'
            ) return;

            this.allowToggle = false;

            this.$controlHolder.removeClass(
                this.currentState
            );

            this.currentState = 'stage-right';

            this.$controlHolder.addClass(
                this.currentState
            );

            gsap.set(
                $('.description-holder .item-2 .desc'),
                {
                    opacity: 0,
                    y: 12
                }
            );

            gsap.to(this.$effectHolder, {
                duration: 1.1,
                x: -distanceToMove,
                ease: Power1.easeOut
            });

            gsap.to(this.$detailHolder, {
                duration: 1.1,
                x: -distanceToMove,
                ease: Power1.easeOut,

                onComplete: () => {

                    this.allowToggle = true;

                }
            });

            gsap.to(
                $('.description-holder .item-2 .desc'),
                {
                    duration: 0.45,
                    opacity: 1,
                    y: 0,
                    ease: Power1.easeOut,
                    delay: 0.65
                }
            );

        });

        /* =====================================
         * GO LEFT
         * ===================================== */
        this.$toLeftSide.on('click', () => {

            if (
                !this.allowToggle ||
                this.currentState !== 'stage-right'
            ) return;

            this.allowToggle = false;

            this.$controlHolder.removeClass(
                this.currentState
            );

            this.currentState = 'stage-left';

            this.$controlHolder.addClass(
                this.currentState
            );

            gsap.set(
                $('.description-holder .item-1 .desc'),
                {
                    opacity: 0,
                    y: 12
                }
            );

            gsap.to(this.$effectHolder, {
                duration: 1.1,
                x: 0,
                ease: Power1.easeOut
            });

            gsap.to(this.$detailHolder, {
                duration: 1.1,
                x: 0,
                ease: Power1.easeOut,

                onComplete: () => {

                    this.allowToggle = true;

                }
            });

            gsap.to(
                $('.description-holder .item-1 .desc'),
                {
                    duration: 0.45,
                    opacity: 1,
                    y: 0,
                    ease: Power1.easeOut,
                    delay: 0.65
                }
            );

        });

    }

}