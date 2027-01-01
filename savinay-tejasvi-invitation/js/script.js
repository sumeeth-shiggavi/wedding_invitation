/**
 * Wedding Invitation Script for Savinay & Tejasvi
 * Replicated from vinitshahdeo/Wedding-Invitation
 */
(function ($) {
    "use strict";
    $('.sakura-falling').sakura();
})(jQuery);

var audio = document.getElementById("my_audio");
var musicToggleBtn = document.getElementById("musicToggleBtn");
var musicBtnLabel = document.getElementById("musicBtnLabel");

function updateMusicButton() {
    if (!audio || !musicBtnLabel) return;
    musicBtnLabel.textContent = audio.paused ? "Play Music" : "Pause Music";
}

function tryPlayMusic() {
    if (!audio || !audio.paused) return;
    audio.play().then(updateMusicButton).catch(function () {});
}

// Attempt immediate autoplay on load (works when browser policy allows)
window.addEventListener('DOMContentLoaded', tryPlayMusic);

// Fallback: start music on first user interaction anywhere on the page
['click', 'touchstart', 'pointerdown', 'keydown'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
        if (musicToggleBtn && (e.target === musicToggleBtn || musicToggleBtn.contains(e.target))) {
            return;
        }
        tryPlayMusic();
    }, { once: true, passive: true });
});

if (musicToggleBtn && audio) {
    musicToggleBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (audio.paused) {
            audio.play().then(updateMusicButton).catch(function () {});
        } else {
            audio.pause();
            updateMusicButton();
        }
    });
}

// Set the date we're counting down to (Muhurtham: Feb 28, 2027 10:35:00 IST)
var countDownDate = new Date("Feb 28, 2027 10:35:00").getTime();

var x = setInterval(function () {
    var now = new Date().getTime();
    var distance = countDownDate - now;

    if (distance < 0) {
        clearInterval(x);
        document.getElementById("time").innerHTML = "<div class='end-msg'>Bless the married couple for a happy life!</div>";
        return;
    }

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("time").innerHTML =
        "<div class='container'>" +
        "<div class='days block'>" + days + "<br>Days</div>" +
        "<div class='hours block'>" + hours + "<br>Hours</div>" +
        "<div class='minutes block'>" + minutes + "<br>Minutes</div>" +
        "<div class='seconds block'>" + seconds + "<br>Seconds</div>" +
        "</div>";
}, 1000);

// Console greeting
var styles = [
    'background: linear-gradient(#D33106, #571402)',
    'border: 4px solid #3E0E02',
    'color: white',
    'display: block',
    'text-shadow: 0 2px 0 rgba(0, 0, 0, 0.3)',
    'box-shadow: 0 2px 0 rgba(255, 255, 255, 0.4) inset, 0 5px 3px -5px rgba(0, 0, 0, 0.5), 0 -13px 5px -10px rgba(255, 255, 255, 0.4) inset',
    'line-height: 40px',
    'text-align: center',
    'font-weight: bold',
    'font-size: 32px'
].join(';');

var styles1 = [
    'color: #FF6C37',
    'display: block',
    'text-shadow: 0 2px 0 rgba(0, 0, 0, 1)',
    'line-height: 40px',
    'font-weight: bold',
    'font-size: 32px'
].join(';');

var styles2 = [
    'color: teal',
    'display: block',
    'text-shadow: 0 2px 0 rgba(0, 0, 0, 1)',
    'line-height: 40px',
    'font-weight: bold',
    'font-size: 32px'
].join(';');

console.log('\n\n%c SAVE THE DATE: 28th Feb, 2027!', styles);
console.log('%cNamdhari Kalyana Mantapa, Baggon Road, Kumta%c\n\nWarm regards: Satyanarayan & Family', styles1, styles2);
