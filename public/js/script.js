(function(document) {
  var toggle = document.querySelector('.sidebar-toggle');
  var sidebar = document.querySelector('#sidebar');
  var checkbox = document.querySelector('#sidebar-checkbox');

  if (window.innerWidth > 1480)
    checkbox.checked = true;

  document.addEventListener('click', function(e) {
    var target = e.target;

    if(!checkbox.checked ||
       sidebar.contains(target) ||
       (target === checkbox || target === toggle)) return;

    checkbox.checked = false;
  }, false);
})(document);

/* Tables: wrap each Markdown <table> in .table-scroll so wide tables scroll
   horizontally on narrow screens while the table itself stays display: table. */
(function () {
  function wrapTables() {
    var tables = document.querySelectorAll(".content table");
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i];
      var p = t.parentNode;
      if (!p || (p.classList && p.classList.contains("table-scroll"))) continue;
      var w = document.createElement("div");
      w.className = "table-scroll";
      p.insertBefore(w, t);
      w.appendChild(t);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wrapTables);
  } else {
    wrapTables();
  }
})();
