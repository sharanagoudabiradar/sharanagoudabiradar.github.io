// main.js - jQuery code for my resume website

$(document).ready(function () {

  // used by the css to start the scroll animation
  $("body").addClass("js");

  // ----- light / dark theme -----
  if (localStorage.getItem("theme") == "light") {
    $("body").addClass("light");
    $("#themeBtn").html('<i class="fa-solid fa-moon"></i>');
  }

  $("#themeBtn").click(function () {
    $("body").toggleClass("light");

    if ($("body").hasClass("light")) {
      localStorage.setItem("theme", "light");
      $(this).html('<i class="fa-solid fa-moon"></i>');
    } else {
      localStorage.setItem("theme", "dark");
      $(this).html('<i class="fa-solid fa-sun"></i>');
    }
  });

  // ----- mobile menu -----
  $("#menuBtn").click(function () {
    $(".nav-links").toggleClass("open");
  });

  // ----- highlight the current page in the menu -----
  var page = window.location.pathname.split("/").pop();
  if (page == "") {
    page = "index.html";
  }
  $(".nav-links a[href='" + page + "']").addClass("active");

  // ----- navbar background and back to top button -----
  $(window).scroll(function () {
    if ($(this).scrollTop() > 50) {
      $(".navbar").addClass("scrolled");
    } else {
      $(".navbar").removeClass("scrolled");
    }

    if ($(this).scrollTop() > 400) {
      $("#topBtn").fadeIn();
    } else {
      $("#topBtn").fadeOut();
    }
  });

  $("#topBtn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  // ----- typing effect on home page -----
  var words = ["Aspiring Software Developer", "Full-Stack Web Developer", "AI Enthusiast", "Problem Solver"];
  var wordIndex = 0;
  var letterIndex = 0;
  var deleting = false;

  function typeText() {
    var word = words[wordIndex];

    if (deleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }

    $("#typing").text(word.substring(0, letterIndex));

    if (!deleting && letterIndex == word.length) {
      deleting = true;
      setTimeout(typeText, 1500);   // wait before deleting
    } else if (deleting && letterIndex == 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeText, 300);
    } else {
      setTimeout(typeText, deleting ? 40 : 90);
    }
  }

  if ($("#typing").length) {
    typeText();
  }

  // ----- show sections, numbers and skill bars when scrolled to -----
  function isVisible(element) {
    var top = $(element).offset().top;
    var bottom = $(window).scrollTop() + $(window).height();
    return top < bottom - 50;
  }

  function fillBars(box) {
    $(box).find(".skill").each(function () {
      var percent = $(this).data("percent");
      $(this).find(".skill-name span:last-child").text(percent + "%");
      $(this).find(".bar div").css("width", percent + "%");
    });
  }

  function countUp(element) {
    var target = $(element).data("count");
    var decimals = $(element).data("decimals") || 0;
    var sign = $(element).data("sign") || "";

    $({ value: 0 }).animate({ value: target }, {
      duration: 1500,
      step: function (now) {
        $(element).text(now.toFixed(decimals) + sign);
      },
      complete: function () {
        $(element).text(target.toFixed(decimals) + sign);
      }
    });
  }

  function checkScroll() {
    $(".fade").each(function () {
      if (isVisible(this)) {
        $(this).addClass("show");
      }
    });

    $(".num").each(function () {
      if (isVisible(this) && !$(this).hasClass("done")) {
        $(this).addClass("done");
        countUp(this);
      }
    });

    var box = $(".skill-box.active");
    if (box.length && isVisible(box) && !box.hasClass("filled")) {
      box.addClass("filled");
      fillBars(box);
    }
  }

  $(window).on("scroll resize", checkScroll);
  checkScroll();

  // ----- skill tabs -----
  $(".tab-btn").click(function () {
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");

    $(".skill-box").removeClass("active");
    $(".bar div").css("width", "0");

    var box = $("#" + $(this).data("tab"));
    box.addClass("active").hide().fadeIn(300);
    setTimeout(function () {
      fillBars(box);
    }, 50);
  });

  // ----- show / hide project features -----
  $(".more-btn").click(function () {
    var button = $(this);
    button.prev(".more").slideToggle(300, function () {
      if ($(this).is(":visible")) {
        button.text("Hide features");
      } else {
        button.text("Show features");
      }
    });
  });

  // ----- print resume / bio-data -----
  $("#printBtn").click(function () {
    $(".skill-box").each(function () {
      fillBars(this);
    });
    window.print();
  });

  // ----- contact form -----
  $("#message").on("input", function () {
    $("#count").text($(this).val().length + "/500");
  });

  function showError(id, isWrong) {
    if (isWrong) {
      $("#" + id).parent().addClass("invalid");
    } else {
      $("#" + id).parent().removeClass("invalid");
    }
    return !isWrong;
  }

  $("#contactForm").submit(function (e) {
    e.preventDefault();

    var name = $("#name").val().trim();
    var email = $("#email").val().trim();
    var phone = $("#phone").val().trim();
    var reason = $("#reason").val();
    var message = $("#message").val().trim();

    var emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    var phonePattern = /^[6-9][0-9]{9}$/;

    var ok = true;
    ok = showError("name", name.length < 3) && ok;
    ok = showError("email", !emailPattern.test(email)) && ok;
    ok = showError("phone", phone != "" && !phonePattern.test(phone)) && ok;
    ok = showError("reason", reason == "") && ok;
    ok = showError("message", message.length < 15) && ok;

    if (!ok) {
      return;
    }

    $("#successMsg").text("Thank you " + name + "! Your email app will open with the message. Press Send there to send it to me.").slideDown();

    // the site has no server, so the message is sent through the visitor's email app
    var body = message + "\n\nFrom: " + name + "\nEmail: " + email + "\nPhone: " + phone;
    window.location.href = "mailto:sharanagoudabiradar15@gmail.com?subject=" +
      encodeURIComponent("Portfolio - " + reason) + "&body=" + encodeURIComponent(body);

    this.reset();
    $("#count").text("0/500");
  });

  // ----- year in footer, today's date and age on bio-data -----
  var today = new Date();
  $("#year").text(today.getFullYear());

  var months = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];
  $("#today").text(today.getDate() + " " + months[today.getMonth()] + " " + today.getFullYear());

  // date of birth: 5 July 2006
  var dob = new Date(2006, 6, 5);
  var age = today.getFullYear() - dob.getFullYear();
  if (today.getMonth() < dob.getMonth() ||
     (today.getMonth() == dob.getMonth() && today.getDate() < dob.getDate())) {
    age--;
  }
  $("#age").text(age + " years");

});
