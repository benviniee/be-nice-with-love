// =====================================================
// 1. GET THE HTML ELEMENTS
// =====================================================

const recipientInput = document.getElementById("recipient");
const senderInput = document.getElementById("sender");
const messageInput = document.getElementById("message");
const songInput = document.getElementById("song");

const previewButton = document.getElementById("previewButton");
const editButton = document.getElementById("editButton");

const previewSection = document.getElementById("previewSection");
const previewGreeting = document.getElementById("previewGreeting");
const previewMessage = document.getElementById("previewMessage");
const previewSignature = document.getElementById("previewSignature");
const previewSong = document.getElementById("previewSong");

const envelopeArea = document.getElementById("envelopeArea");
const envelopeButton = document.getElementById("envelopeButton");
const letterPaper = document.getElementById("letterPaper");


// =====================================================
// 2. PREVIEW THE LETTER
// =====================================================

previewButton.addEventListener("click", function () {
    const recipient = recipientInput.value.trim();
    const sender = senderInput.value.trim();
    const message = messageInput.value.trim();
    const song = songInput.value.trim();

    // Use the receiver's name in the greeting.
    if (recipient !== "") {
        previewGreeting.textContent = "Dear " + recipient + ",";
    } else {
        previewGreeting.textContent = "Dear you,";
    }

    // Show the message and sender's name.
    previewMessage.textContent = message;

    if (sender !== "") {
        previewSignature.textContent = "With love,\n" + sender;
    } else {
        previewSignature.textContent = "With love";
    }

    // Show the song link only when a link was entered.
    if (song !== "") {
        previewSong.href = song;
        previewSong.hidden = false;
    } else {
        previewSong.hidden = true;
    }

    // Check which letter opening style the visitor selected.
    const selectedStyle = document.querySelector(
        'input[name="letterStyle"]:checked'
    ).value;

    previewSection.hidden = false;

    if (selectedStyle === "envelope") {
        envelopeButton.hidden = false;
        letterPaper.hidden = true;
    } else {
        envelopeButton.hidden = true;
        letterPaper.hidden = false;
    }

    previewSection.scrollIntoView({
        behavior: "smooth"
    });
});


// =====================================================
// 3. OPEN THE ENVELOPE
// =====================================================

envelopeButton.addEventListener("click", function () {
    letterPaper.hidden = false;
    envelopeButton.hidden = true;
});


// =====================================================
// 4. GO BACK AND EDIT THE LETTER
// =====================================================

editButton.addEventListener("click", function () {
    previewSection.hidden = true;

    document.querySelector(".editor-section").scrollIntoView({
        behavior: "smooth"
    });
});
