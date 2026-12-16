// Automatically update copyright year

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// Today's date and age on the bio-data page

const today = new Date();

const todayText = document.getElementById("today");

if (todayText) {
    todayText.textContent = today.toLocaleDateString("en-GB");
}

const ageText = document.getElementById("age");

if (ageText) {
    const birthday = new Date(2006, 6, 5); // 5 July 2006 (months start from 0)
    let age = today.getFullYear() - birthday.getFullYear();

    // if birthday has not come yet this year
    if (today.getMonth() < birthday.getMonth() ||
        (today.getMonth() === birthday.getMonth() && today.getDate() < birthday.getDate())) {
        age--;
    }

    ageText.textContent = age + " years";
}


// jQuery functionality

$(document).ready(function () {

    // Show and hide declaration

    $("#toggleDeclaration").click(function () {

        $("#declaration").slideToggle(300);

        if ($(this).text().trim() === "Show Declaration") {
            $(this).text("Hide Declaration");
        } else {
            $(this).text("Show Declaration");
        }

    });


    // Contact form validation

    $("#contactForm").submit(function (event) {

        event.preventDefault();

        const name = $("#name").val().trim();
        const email = $("#email").val().trim();
        const message = $("#message").val().trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

        let valid = true;

        $(".error").hide();

        if (name === "") {
            $("#nameError").show();
            valid = false;
        }

        if (!emailPattern.test(email)) {
            $("#emailError").show();
            valid = false;
        }

        if (message.length < 10) {
            $("#messageError").show();
            valid = false;
        }

        if (valid) {
            $("#formMessage")
                .text("Thank you " + name + "! Your email app will open. Press Send there to send me the message.")
                .fadeIn();

            // no server, so the message goes through the visitor's email app
            const body = message + "\n\nFrom: " + name + " (" + email + ")";
            window.location.href = "mailto:sharanagoudabiradar15@gmail.com?subject=" +
                encodeURIComponent("Message from portfolio") +
                "&body=" + encodeURIComponent(body);

            this.reset();
        }

    });

});
