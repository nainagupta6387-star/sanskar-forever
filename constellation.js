const starMessages = [
    "You are my favourite person in this universe. ♡",
    "If I could choose again, I'd still choose you.",
    "You make my ordinary days magical.",
    "No distance can change how special you are to me.",
    "My favourite memories have you in them.",
    "You are my once-in-a-lifetime kind of person.",
    "Here's to our forever, one star at a time. ♡"
];

function showStarMessage(index) {
    document.getElementById("starMessage").textContent =
        starMessages[index];
}