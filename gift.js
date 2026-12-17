function openGift() {
    const giftBox = document.getElementById("giftBox");
    const giftMessage = document.getElementById("giftMessage");
    const giftHint = document.getElementById("giftHint");

    giftBox.classList.add("opened");
    giftMessage.classList.add("show");

    giftHint.textContent = "A little piece of my heart, just for you ♡";
}