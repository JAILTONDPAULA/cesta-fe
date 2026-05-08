import Preload from '../helper/Preload';
import './../../sass/pages/home.sass';

class Page {
    constructor() {
        this.init();
    }

    init() {
        Preload.hide();
    }
}

new Page();
