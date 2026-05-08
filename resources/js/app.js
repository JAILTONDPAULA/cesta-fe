import './../sass/app.sass';
import '@fortawesome/fontawesome-free/css/all.min.css';
import $       from 'jquery';
import Preload from './helper/Preload';
import Request from './helper/Request';
import Toast   from './components/toast/toast';
import Dialog  from './components/dialog/Dialog';

window.$       = $;
window.Preload = Preload;
window.Request = Request;
window.Toast   = Toast;
window.Dialog  = Dialog;

class Page {
    constructor() {
        this.init();
    }

    init() {
        this.dom();
    //    Preload.hide();
    }

    dom() {
        $(document).on('click', '.close-dialog', Dialog.destroy);
    }
}

new Page();


