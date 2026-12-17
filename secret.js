function unlockSecret() {
    const correctPassword = "forever";

    const enteredPassword = document
        .getElementById("secretPassword")
        .value.trim();

    const errorMessage = document.getElementById("secretError");
    const secretMessage = document.getElementById("secretMessage");

    if (enteredPassword.toLowerCase() === correctPassword) {
        errorMessage.textContent = "";
        secretMessage.classList.add("show");
    } else {
        errorMessage.textContent =
            "Oops! That's not our secret password. Try again ♡";

        secretMessage.classList.remove("show");
    }
}