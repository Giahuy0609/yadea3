export default class MenuMobile {
    constructor() {
        this.toggleBtn = document.getElementById('js-menu-toggle');
        this.menu = document.getElementById('js-menu');
        if (!this.toggleBtn || !this.menu) return;

        this.init();
    }

    init() {
        this.toggleBtn.addEventListener('click', () => {
            const isOpen = this.menu.classList.toggle('open');
            this.toggleBtn.classList.toggle('active', isOpen);
            
            // Thay đổi icon toggle
            const iconOpen = this.toggleBtn.querySelector('.header__icon-open');
            const iconClose = this.toggleBtn.querySelector('.header__icon-close');
            if (isOpen) {
                iconOpen.style.display = 'none';
                iconClose.style.display = 'block';
            } else {
                iconOpen.style.display = 'block';
                iconClose.style.display = 'none';
            }
        });
    }
}