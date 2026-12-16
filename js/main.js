/* =========================================================
   main.js — interactions for the resume website (jQuery)
   ========================================================= */
$(function () {
  $("html").addClass("js-ready");   // enables scroll-reveal animations

  /* ---------- 1. Highlight the current page in the menu ---------- */
  var page = location.pathname.split("/").pop() || "index.html";
  $(".nav-links a").each(function () {
    if ($(this).attr("href") === page) $(this).addClass("active");
  });

  /* ---------- 2. Mobile menu toggle ---------- */
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
    $(this).text($(".nav-links").hasClass("open") ? "✕" : "☰");
  });
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").text("☰");
  });

  /* ---------- 3. Dark / light theme (remembered in localStorage) ---------- */
  function setThemeIcon() {
    $(".theme-toggle").text($("body").hasClass("light") ? "🌙" : "☀️");
  }
  setThemeIcon();
  $(".theme-toggle").on("click", function () {
    $("body").toggleClass("light");
    try { localStorage.setItem("theme", $("body").hasClass("light") ? "light" : "dark"); } catch (e) {}
    setThemeIcon();
  });

  /* ---------- 4. Navbar shadow + back-to-top on scroll ---------- */
  function onScroll() {
    var y = $(window).scrollTop();
    $(".navbar").toggleClass("scrolled", y > 30);
    if (y > 400) $("#toTop").fadeIn(200); else $("#toTop").fadeOut(200);
  }
  $(window).on("scroll", onScroll);
  onScroll();
  $("#toTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  /* ---------- 5. Typing effect (Home) ---------- */
  var $typed = $("#typed");
  if ($typed.length) {
    var roles = ["Aspiring Software Developer", "Full-Stack Web Developer", "AI Enthusiast", "Problem Solver"];
    var r = 0, c = 0, deleting = false;
    (function type() {
      var word = roles[r];
      $typed.text(word.substring(0, c));
      if (!deleting && c < word.length) { c++; setTimeout(type, 80); }
      else if (!deleting) { deleting = true; setTimeout(type, 1600); }
      else if (c > 0) { c--; setTimeout(type, 40); }
      else { deleting = false; r = (r + 1) % roles.length; setTimeout(type, 300); }
    })();
  }

  /* ---------- 6. Scroll reveal, counters and skill bars ---------- */
  function animateCounter($el) {
    if ($el.data("done")) return;
    $el.data("done", true);
    var target = parseFloat($el.data("count")), dec = parseInt($el.data("dec"), 10) || 0,
        suffix = $el.data("suffix") || "";
    $({ n: 0 }).animate({ n: target }, {
      duration: 1600, easing: "swing",
      step: function (now) { $el.text(now.toFixed(dec) + suffix); },
      complete: function () { $el.text(target.toFixed(dec) + suffix); }
    });
  }

  function fillBars($scope) {
    $scope.find(".skill").each(function () {
      var pct = $(this).data("pct");
      $(this).find(".pct").text(pct + "%");
      $(this).find(".bar-fill").css({ width: pct + "%", "--w": pct + "%" });
    });
  }

  function inView($el) {
    var top = $el.offset().top, winBottom = $(window).scrollTop() + $(window).height();
    return top < winBottom - 60;
  }

  function reveal() {
    $(".reveal:not(.show)").each(function () {
      if (inView($(this))) $(this).addClass("show");
    });
    $(".num[data-count]").each(function () {
      if (inView($(this))) animateCounter($(this));
    });
    var $panel = $(".tab-panel.active");
    if ($panel.length && !$panel.data("filled") && inView($panel)) {
      $panel.data("filled", true);
      fillBars($panel);
    }
  }
  $(window).on("scroll resize", reveal);
  reveal();

  /* Percent labels are visible even before bars animate */
  $(".skill").each(function () { $(this).find(".pct").text($(this).data("pct") + "%"); });

  /* ---------- 7. Skill tabs ---------- */
  $(".tab-btn").on("click", function () {
    var id = "#tab-" + $(this).data("tab");
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");
    $(".tab-panel").removeClass("active").find(".bar-fill").css("width", 0);
    $(id).addClass("active").hide().fadeIn(300);
    setTimeout(function () { fillBars($(id)); }, 50);
  });

  /* ---------- 8. Project "Show features" toggle ---------- */
  $(".toggle-more").on("click", function () {
    var $btn = $(this), $more = $btn.siblings(".more");
    $more.slideToggle(250, function () {
      $btn.text($more.is(":visible") ? "Hide features ▴" : "Show features ▾");
    });
  });

  /* ---------- 9. Print / save as PDF ---------- */
  $("#printBtn").on("click", function () {
    $(".skill").each(function () {               // make every bar full before printing
      $(this).find(".bar-fill").css("--w", $(this).data("pct") + "%");
    });
    window.print();
  });

  /* ---------- 10. Toast helper + placeholder links ---------- */
  function toast(msg) {
    $(".toast").stop(true, true).text(msg).fadeIn(200).delay(2200).fadeOut(400);
  }
  $(".todo-link").on("click", function (e) {
    if ($(this).attr("href") === "#") { e.preventDefault(); toast("This profile link will be added soon."); }
  });

  /* ---------- 11. Copy to clipboard (Contact) ---------- */
  $(".copy-btn").on("click", function () {
    var text = $($(this).data("copy")).text();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { toast("Copied: " + text); },
                                               function () { toast("Copy failed — please select the text."); });
    } else {
      toast("Copy not supported — please select the text.");
    }
  });

  /* ---------- 12. Contact form validation ---------- */
  var $form = $("#contactForm");
  if ($form.length) {
    $("#message").on("input", function () { $("#count").text($(this).val().length); });

    var rules = {
      name: function (v) { return /^[A-Za-z][A-Za-z .'-]{2,}$/.test(v); },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
      phone: function (v) { return v === "" || /^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/\s/g, "")); },
      subject: function (v) { return v !== ""; },
      message: function (v) { return v.length >= 15; }
    };

    function check($input) {
      var ok = rules[$input.attr("name")]($.trim($input.val()));
      $input.closest(".field").toggleClass("error", !ok);
      return ok;
    }

    $form.find("input, select, textarea").on("blur change", function () { check($(this)); });

    $form.on("submit", function (e) {
      e.preventDefault();
      var valid = true;
      $form.find("input, select, textarea").each(function () { if (!check($(this))) valid = false; });
      if (!valid) {
        $form.find(".error").first().find("input, select, textarea").trigger("focus");
        return;
      }
      var name = $.trim($("#name").val()),
          subject = $("#subject").val(),
          body = $.trim($("#message").val()) + "\n\n— " + name + "\n" + $.trim($("#email").val()) +
                 ($.trim($("#phone").val()) ? "\n" + $.trim($("#phone").val()) : "");

      $("#formSuccess")
        .html("✅ Thank you, <b>" + $("<i>").text(name).html() + "</b>! Your email app is opening with the message ready. " +
              "Press <b>Send</b> there to deliver it to sharanagoudabiradar15@gmail.com.")
        .hide().slideDown(300);

      // A static site has no mail server, so hand the message to the visitor's email app.
      window.location.href = "mailto:sharanagoudabiradar15@gmail.com" +
        "?subject=" + encodeURIComponent("[Portfolio] " + subject) +
        "&body=" + encodeURIComponent(body);

      $form[0].reset();
      $("#count").text(0);
    });
  }

  /* ---------- 13. Dates (footer year, bio-data date) ---------- */
  var now = new Date();
  $(".year").text(now.getFullYear());
  $("#today").text(now.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }));

  /* Age on the bio-data page, worked out from the date of birth so it stays correct every year */
  var $age = $("#age");
  if ($age.length && $age.data("dob")) {
    var p = String($age.data("dob")).split("-"),            // "YYYY-MM-DD"
        dob = new Date(+p[0], +p[1] - 1, +p[2]),
        years = now.getFullYear() - dob.getFullYear();
    if (now.getMonth() < dob.getMonth() ||
        (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) years--;
    $age.text(years + " years");
  }
});
