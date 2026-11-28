// rizkyridho90 — script sederhana
(function () {
  "use strict";

  // Tahun otomatis di bagian bawah
  var tahun = document.getElementById("tahun");
  if (tahun) tahun.textContent = new Date().getFullYear();

  // Elemen muncul halus saat di-scroll
  var item = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var pengamat = new IntersectionObserver(function (daftar) {
      daftar.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("tampil");
          pengamat.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    item.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      pengamat.observe(el);
    });
  } else {
    item.forEach(function (el) { el.classList.add("tampil"); });
  }
})();
