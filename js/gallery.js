// Photo galleries: any <div class="gallery" data-gallery> of image links opens in a lightbox
// that sizes itself to the current photo. Move between photos with the buttons, the arrow keys,
// a sideways swipe, or a sideways trackpad scroll.
(function () {
  var galleries = document.querySelectorAll("[data-gallery]");
  if (!galleries.length || !window.HTMLDialogElement) return;

  var dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.setAttribute("aria-label", "Photo viewer");
  dlg.innerHTML =
    '<figure class="lb-figure"><img alt="" draggable="false"><figcaption></figcaption></figure>' +
    '<div class="lb-bar">' +
    '<button type="button" class="btn lb-prev" aria-label="Previous photo" title="Previous">&larr;</button>' +
    '<span class="lb-count" aria-live="polite"></span>' +
    '<button type="button" class="btn lb-next" aria-label="Next photo" title="Next">&rarr;</button>' +
    '<button type="button" class="btn lb-close" aria-label="Close viewer" title="Close (Esc)">close [x]</button>' +
    "</div>";
  document.body.appendChild(dlg);

  var figure = dlg.querySelector(".lb-figure");
  var img = figure.querySelector("img");
  var cap = figure.querySelector("figcaption");
  var count = dlg.querySelector(".lb-count");
  var prev = dlg.querySelector(".lb-prev");
  var next = dlg.querySelector(".lb-next");
  var links = [];
  var index = 0;

  function show(i) {
    var n = links.length;
    index = ((i % n) + n) % n;
    var a = links[index];
    var thumb = a.querySelector("img");
    var alt = thumb ? thumb.alt : "";
    img.src = a.href;
    img.alt = alt;
    cap.textContent = alt;
    cap.hidden = !alt;
    count.textContent = (index + 1) + " / " + n;
    prev.hidden = next.hidden = n < 2;
    // warm the cache for the neighbours so flipping is quick
    [index + 1, index - 1].forEach(function (j) {
      new Image().src = links[((j % n) + n) % n].href;
    });
  }
  function go(dir) { show(index + dir); }

  galleries.forEach(function (g) {
    var group = Array.prototype.slice.call(g.querySelectorAll("a"));
    group.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        links = group;
        show(i);
        dlg.showModal();
      });
    });
  });

  prev.addEventListener("click", function () { go(-1); });
  next.addEventListener("click", function () { go(1); });
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
  });

  // sideways swipe on touch screens and drags with a mouse
  var startX = 0, startY = 0, tracking = false;
  figure.addEventListener("pointerdown", function (e) { startX = e.clientX; startY = e.clientY; tracking = true; });
  figure.addEventListener("pointercancel", function () { tracking = false; });
  figure.addEventListener("pointerup", function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  });

  // sideways trackpad or mouse-wheel scroll
  var wheelLock = false;
  dlg.addEventListener("wheel", function (e) {
    if (wheelLock || Math.abs(e.deltaX) < 30 || Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
    wheelLock = true;
    go(e.deltaX > 0 ? 1 : -1);
    setTimeout(function () { wheelLock = false; }, 400);
  }, { passive: true });
})();