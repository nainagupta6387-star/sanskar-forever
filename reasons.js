const loveReasons = [
    "Because your presence makes ordinary days special.",
    "Because you make me feel understood.",
    "Because your smile can change my mood.",
    "Because I can be myself around you.",
    "Because you make little moments memorable.",
    "Because you listen to my random stories.",
    "Because you make distance feel smaller.",
    "Because I love talking to you.",
    "Because you are an important part of my life.",
    "Because every memory with you is precious.",
    "Because you make me laugh.",
    "Because you remember little things.",
    "Because you encourage me.",
    "Because you make me feel appreciated.",
    "Because your happiness matters to me.",
    "Because I love our conversations.",
    "Because you make boring days better.",
    "Because you are wonderfully unique.",
    "Because I enjoy making memories with you.",
    "Because you bring warmth into my life.",
    "Because I love your silly side.",
    "Because you make me feel special.",
    "Because you inspire me to grow.",
    "Because I trust you.",
    "Because I love your little habits.",
    "Because you make me smile unexpectedly.",
    "Because you are thoughtful.",
    "Because I love spending time with you.",
    "Because you make me feel valued.",
    "Because you are my favourite person to talk to.",
    "Because you make simple things meaningful.",
    "Because you are patient with me.",
    "Because I love your sense of humour.",
    "Because you make memories unforgettable.",
    "Because you understand my silence.",
    "Because you bring comfort to difficult days.",
    "Because I love learning new things about you.",
    "Because you are caring.",
    "Because you make me feel heard.",
    "Because you add magic to ordinary moments.",
    "Because I love your honesty.",
    "Because you make me hopeful.",
    "Because you celebrate little joys.",
    "Because you have your own special charm.",
    "Because I love your enthusiasm.",
    "Because you make me feel less alone.",
    "Because you respect my thoughts.",
    "Because you make me laugh at silly things.",
    "Because you are precious to me.",
    "Because you make every conversation count.",
    "Because you have a beautiful heart.",
    "Because you make me feel comfortable.",
    "Because I love your random messages.",
    "Because you make time feel special.",
    "Because you are supportive.",
    "Because you bring peace to my day.",
    "Because I love your little surprises.",
    "Because you make me feel appreciated.",
    "Because you are fun to be around.",
    "Because you make me believe in good things.",
    "Because I love your unique perspective.",
    "Because you make ordinary days brighter.",
    "Because you are someone I can count on.",
    "Because I cherish our shared memories.",
    "Because you make me feel important.",
    "Because you have a lovely personality.",
    "Because I love your thoughtful gestures.",
    "Because you make me curious about tomorrow.",
    "Because you bring joy into my life.",
    "Because you are genuinely special.",
    "Because I love the way you tell stories.",
    "Because you make me feel accepted.",
    "Because you are kind in your own ways.",
    "Because I enjoy every little update from you.",
    "Because you make me feel lucky.",
    "Because you turn moments into memories.",
    "Because you make me feel understood.",
    "Because I love your determination.",
    "Because you make me smile without trying.",
    "Because you are one of a kind.",
    "Because I value your presence.",
    "Because you make life more interesting.",
    "Because I love your caring nature.",
    "Because you make me feel hopeful.",
    "Because our memories mean a lot to me.",
    "Because you make me laugh even on dull days.",
    "Because you are worth celebrating.",
    "Because I love the person you are.",
    "Because you make little things beautiful.",
    "Because you bring happiness to my heart.",
    "Because you are part of my favourite memories.",
    "Because I love discovering your dreams.",
    "Because you make me feel special in small ways.",
    "Because you make every day a little brighter.",
    "Because I appreciate everything you are.",
    "Because you are important to my story.",
    "Because there is nobody exactly like you.",
    "Because you make my world feel warmer.",
    "Because simply being you is a reason."
];

let remainingReasons = [...loveReasons];

function showReason() {
    if (remainingReasons.length === 0) {
        document.getElementById("reasonText").textContent =
            "You have opened all 100 reasons. But I have a million more. ♡";

        document.getElementById("reasonCount").textContent =
            "All 100 reasons discovered!";
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * remainingReasons.length
    );

    const reason = remainingReasons.splice(randomIndex, 1)[0];

    document.getElementById("reasonText").textContent = reason;

    document.getElementById("reasonCount").textContent =
        remainingReasons.length + " little reasons left ♡";
}