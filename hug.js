function sendHug() {
    const animation = document.getElementById("hugAnimation");
    const message = document.getElementById("hugMessage");

    animation.classList.remove("active");

    void animation.offsetWidth;

    animation.classList.add("active");

    message.textContent =
        "A big warm hug, just for you, Sanskar! ♡";
}