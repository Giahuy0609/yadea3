// Nạp SCSS Core toàn bộ trang
import './scss/main.scss';

// Nạp các Module Chức năng ES6
import MenuMobile from './js/modules/MenuMobile';
import FeatureEffects from './js/modules/FeatureEffects';
import EasyControl from './js/modules/EasyControl';
import ColorSlider from './js/modules/ColorSlider';
import Newslider from './js/modules/Newslider';
import control from './js/modules/control';
import banner from './js/modules/banner';
import Design from './js/modules/Design';
import trunk from './js/modules/trunk';
import light from './js/modules/light';
import water from './js/modules/water';
import position from './js/modules/position';
import screen from './js/modules/screen';
import antithief from './js/modules/antithief';
import  savingenergy from './js/modules/savingenergy';
import  anti from './js/modules/anti';

// Kích hoạt khi toàn bộ cây DOM tải xong
document.addEventListener('DOMContentLoaded', () => {
    new MenuMobile();
    new FeatureEffects();
    new EasyControl();
    new ColorSlider();
     new   Newslider();
     new control();
     new banner();
     new Design();
     new trunk();
        new light();
        new water();
        new position();
        new screen();
        new antithief();
        new savingenergy();
        new anti();
    console.log(`[Yadea Engine]: Khởi chạy trên môi trường: ${import.meta.env.MODE}`);
});