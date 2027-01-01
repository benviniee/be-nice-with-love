
// =====================================================
// 1. SUPABASE CONNECTION
// =====================================================

const SUPABASE_URL = "https://gnkdpgrrzyryoztofkzq.supabase.co";

const SUPABASE_KEY = "sb_publishable_agkH1sd671Ge4knEhEEgyA__ooqjvL";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

console.log("Supabase connection initialized!");


// =====================================================
// 2. GET HTML ELEMENTS
// =====================================================

// Opening screen

const welcomeScreen = document.getElementById("welcomeScreen");
const beginButton = document.getElementById("beginButton");
const mainWebsite = document.getElementById("mainWebsite");

// Letter inputs

const recipientInput = document.getElementById("recipient");
const senderInput = document.getElementById("sender");
const messageInput = document.getElementById("message");
const songInput = document.getElementById("song");

// Buttons

const previewButton = document.getElementById("previewButton");
const editButton = document.getElementById("editButton");
const saveButton = document.getElementById("saveButton");
const envelopeButton = document.getElementById("envelopeButton");

// Preview elements

const previewSection = document.getElementById("previewSection");
const previewGreeting = document.getElementById("previewGreeting");
const previewMessage = document.getElementById("previewMessage");
const previewSignature = document.getElementById("previewSignature");
const previewSong = document.getElementById("previewSong");
const previewFlower = document.getElementById("previewFlower");

const letterPaper = document.getElementById("letterPaper");

// Sharing elements

const shareResult = document.getElementById("shareResult");
const shareLink = document.getElementById("shareLink");
const copyButton = document.getElementById("copyLinkButton");


// =====================================================
// 3. CHECK HTML ELEMENTS
// =====================================================

const requiredElements = [
  welcomeScreen,
  beginButton,
  mainWebsite,
  recipientInput,
  senderInput,
  messageInput,
  songInput,
  previewButton,
  editButton,
  saveButton,
  previewSection,
  previewGreeting,
  previewMessage,
  previewSignature,
  previewSong,
  previewFlower,
  envelopeButton,
  letterPaper,
  shareResult,
  shareLink,
  copyButton
];

if (requiredElements.some(element => !element)) {
  console.error("Some HTML elements are missing.");
  throw new Error("Missing HTML elements. Check index.html.");
}


// =====================================================
// 4. OPEN THE WEBSITE
// =====================================================

beginButton.addEventListener("click", function () {

  welcomeScreen.hidden = true;

  mainWebsite.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// =====================================================
// 5. GET SELECTED LETTER STYLE
// =====================================================

function getLetterStyle() {

  const selectedOption = document.querySelector(
    'input[name="letterStyle"]:checked'
  );

  return selectedOption ? selectedOption.value : "direct";

}


// =====================================================
// 6. GET SELECTED FLOWER
// =====================================================

function getSelectedFlower() {

  const selectedFlower = document.querySelector(
    'input[name="flowerChoice"]:checked'
  );

  return selectedFlower ? selectedFlower.value : "";

}


// =====================================================
// 7. VALIDATE SONG URL
// =====================================================

function isValidSongURL(value) {

  if (!value) {
    return true;
  }

  try {

    const url = new URL(value);

    return (
      url.protocol === "https:" ||
      url.protocol === "http:"
    );

  } catch {

    return false;

  }

}


// =====================================================
// 8. DISPLAY SELECTED FLOWER
// =====================================================

function displaySelectedFlower() {

  const flower = getSelectedFlower();

  if (flower) {

    previewFlower.src = "images/" + flower;

    previewFlower.alt = "Selected flower bouquet";

    previewFlower.hidden = false;

  } else {

    previewFlower.removeAttribute("src");

    previewFlower.hidden = true;

  }

}


// =====================================================
// 9. PREVIEW THE LETTER
// =====================================================

previewButton.addEventListener("click", function () {

  const recipient = recipientInput.value.trim();

  const sender = senderInput.value.trim();

  const message = messageInput.value.trim();

  constsong = songInput.value.trim();


  // Check message

  if (!message) {

    alert("Please write your letter first.");

    messageInput.focus();

    return;

  }


  // Check song URL

  if (!isValidSongURL(song)) {

    alert("Please enter a valid song link.");

    songInput.focus();

    return;

  }


  // Greeting

  previewGreeting.textContent = recipient
    ? "Dear " + recipient + ","
    : "Dear you,";


  // Message

  previewMessage.textContent = message;


  // Signature

  previewSignature.textContent = sender
    ? "With love,\n" + sender
    : "With love";


  // Song

  if (song) {

    previewSong.href = song;

    previewSong.hidden = false;

  } else {

    previewSong.removeAttribute("href");

    previewSong.hidden = true;

  }


  // Flower

  displaySelectedFlower();


  // Hide previous sharing result

  shareResult.hidden = true;


  // Reset save button

  saveButton.disabled = false;

  saveButton.textContent = "Save & Create Link";


  // Show preview

  previewSection.hidden = false;


  // Check letter style

  const selectedStyle = getLetterStyle();

  if (selectedStyle === "envelope") {

    envelopeButton.hidden = false;

    letterPaper.hidden = true;

  } else {

    envelopeButton.hidden = true;

    letterPaper.hidden = false;

  }


  // Scroll to preview

  previewSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});


// =====================================================
// 10. OPEN THE ENVELOPE
// =====================================================

envelopeButton.addEventListener("click", function () {

  letterPaper.hidden = false;

  envelopeButton.hidden = true;

  letterPaper.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

});


// =====================================================
// 11. EDIT THE LETTER
// =====================================================

editButton.addEventListener("click", function () {

  previewSection.hidden = true;

  shareResult.hidden = true;

  document.querySelector(".editor-section").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});


// =====================================================
// 12. SAVE LETTER TO SUPABASE
// =====================================================

saveButton.addEventListener("click", async function () {

  const recipient = recipientInput.value.trim();

  const sender = senderInput.value.trim();

  const message = messageInput.value.trim();

  const song = songInput.value.trim();

  const selectedStyle = getLetterStyle();

  const selectedFlower = getSelectedFlower();


  // Validate message

  if (!message) {

    alert("Please write your letter before saving.");

    return;

  }


  // Validate song

  if (!isValidSongURL(song)) {

    alert("Please enter a valid song URL.");

    return;

  }


  // Disable button

  saveButton.disabled = true;

  saveButton.textContent = "Saving...";


  try {

    // Create greeting

    const greeting = recipient
      ? "Dear " + recipient + ","
      : "Dear you,";


    // Send letter to Supabase

    const { data, error } = await supabaseClient.rpc(
      "create_letter",
      {

        p_recipient_name: recipient || "you",

        p_greeting: greeting,

        p_message: message,

        p_signature: sender,

        p_song_url: song || null,

        p_delivery_style: selectedStyle,

        p_flower_choice: selectedFlower || null

      }
    );


    // Check database error

    if (error) {

      console.error("Supabase error:", error);

      throw error;

    }


    // Get returned letter ID

    const letterID =
      typeof data === "string"
        ? data
        : Array.isArray(data)
        ? data[0]?.id
        : data?.id;


    if (!letterID) {

      throw new Error("The database did not return a letter ID.");

    }


    // Create shareable link

    const letterURL = new URL(window.location.href);

    letterURL.search = "";

    letterURL.hash = "";

    letterURL.searchParams.set("id", letterID);


    // Display shareable link

    shareLink.href = letterURL.toString();

    shareLink.textContent = letterURL.toString();

    shareResult.hidden = false;

    saveButton.textContent = "Letter Saved!";


    // Scroll to sharing result

    shareResult.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });


    console.log("Letter successfully saved:", letterID);


  } catch (error) {

    console.error("Unable to save letter:", error);

    alert(
      "Sorry! Your letter could not be saved. " +
      "Please check your Supabase settings."
    );

    saveButton.textContent = "Save & Create Link";


  } finally {

    saveButton.disabled = false;

  }

});


// =====================================================
// 13. COPY SHAREABLE LINK
// =====================================================

copyButton.addEventListener("click", async function () {

  try {

    await navigator.clipboard.writeText(shareLink.href);

    copyButton.textContent = "Copied!";

    setTimeout(() => {

      copyButton.textContent = "Copy Link";

    }, 2000);


  } catch (error) {

    console.error("Copy failed:", error);

    alert("Please copy the link manually.");

  }

});


// =====================================================
// 14. INITIALIZE WEBSITE
// =====================================================

welcomeScreen.hidden = false;

mainWebsite.hidden = true;

previewSection.hidden = true;

shareResult.hidden = true;

previewFlower.hidden = true;

console.log("Be:nice with love. is ready! ♡");