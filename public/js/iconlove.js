var btnsIcnLove = document.querySelectorAll('.btn-icnlove');

btnsIcnLove.forEach(function (btn) {
    btn.addEventListener('click', function () {
        var icon = btn.querySelector(".icon-love");
        if (icon.classList.contains("far")) {
            icon.classList.remove("far");
            icon.classList.add("fas");
            icon.style.color = "red";
        } else {
            icon.classList.remove("fas");
            icon.classList.add("far");
            icon.style.color = "red";
        }
    });
});

