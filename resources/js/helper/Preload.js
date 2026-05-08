export default class Preload {
    static show() {
        $("#preload").fadeIn(200, function() {
            $(this).css('display', 'flex');
        });
    }

    static hide() {
        $("#preload").fadeOut(200);
    }

}
