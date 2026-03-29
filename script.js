console.log("Script.js file is running successfully");

var menuIcon = document.querySelector(".menuIcon");
var navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", toggleMenu);

function toggleMenu() {
  navLinks.classList.toggle("active");
  if (navLinks.classList.contains("active")) {
    menuIcon.classList.replace("ri-menu-4-fill", "ri-close-fill");
  } else {
    menuIcon.classList.replace("ri-close-fill", "ri-menu-4-fill");
  }
}

// Voice selection and speech synthesis
let voices = [];
const voiceSelect = document.getElementById('voiceSelect');

function populateVoiceList() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = voices
    .map((voice, index) => `<option value="${index}">${voice.name} (${voice.lang})</option>`)
    .join('');
}

populateVoiceList();
if (speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = populateVoiceList;
}

function speak(text) {
  if (speechSynthesis.speaking) {
    console.error('SpeechSynthesisUtterance is already speaking.');
    return;
  }
  if (text !== '') {
    const utterThis = new SpeechSynthesisUtterance(text);
    const selectedVoice = voices[voiceSelect.selectedIndex - 1];
    if (selectedVoice) {
      utterThis.voice = selectedVoice;
    }
    speechSynthesis.speak(utterThis);
  }
}

let searchInput = document.querySelector(".searchInput");
let searchBtn = document.querySelector(".searchBtn");
let screenLoading = document.querySelector(".screenLoading");
let screenResult = document.querySelector(".screenResult");
let screenNotFound = document.querySelector(".screenNotFound");
let welcomeScreen = document.querySelector(".welcomeScreen");
let searchBox = document.querySelector(".searchBox");


searchBtn.addEventListener("click", getResult);
searchInput.addEventListener("keyup", (e)=>{
  if(e.key == "Enter"){
    getResult()
  };
});

function getResult() {
  if (searchInput.value === "") {
    searchBox.classList.add("required");
    searchInput.focus();
  } else {
    // Show loading screen
    screenLoading.classList.remove("hidden");
    screenResult.classList.add("hidden");
    screenNotFound.classList.add("hidden");
    welcomeScreen.classList.add("hidden");
    
    let API_URL = `https://api.dictionaryapi.dev/api/v2/entries/en/${searchInput.value}`;
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Not found');
        }
        return response.json();
      })
      .then((data) => {
        let word = data[0].word;
        let typeOfSpeech = data[0].meanings.map((el) => el.partOfSpeech).join(" | ");
        let phonetics = data[0].phonetics.map((el) => el.text).join(" | ");
        let phonetic = data[0].phonetic;

        // Check if an audio URL exists
        let audioUrl = data[0].phonetics.length > 0 ? data[0].phonetics[0].audio : null;

        let meaningsHTML = data[0].meanings.map(meaning => {
          let definitionsHTML = meaning.definitions.map(definition => `
            <p class="my-2 text-[#d1d1d1] border-b-[1px] border-[#444444] pb-2">${definition.definition}</p>
            ${definition.example ? `<p><span class="my-2 italic font-[600]">Example: ${definition.example}</span></p>` : ''}
            ${definition.synonyms.length > 0 ? `<h2 class="text-xl font-[700] my-2"><span class="text-white">Synonyms : </span></h2><div class="pl-5 text-[gray]">${definition.synonyms.map(synonym => `<p class="my-2">${synonym}</p>`).join('')}</div>` : ''}
          `).join('');
          return `
            <div>
              <p class="my-2">Part of speech: <b>${meaning.partOfSpeech}</b></p>
              <h2 class="text-xl font-[700] my-2">Definitions:</h2>
              <div class="pl-5 text-[gray]">
                ${definitionsHTML}
              </div>
            </div>
          `;
        }).join('');

        let resultHTML = `
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-4xl font-[700]">${word}</h2>
              <p class="text-[14px] text-[gray]">${typeOfSpeech} ${phonetic}</p>
              <p class="text-[gray]"><span class="text-white text-[14px]">Phonetics : </span><span class="text-[14px]">${phonetics}</span></p>
            </div>
            <div>
              ${audioUrl ? `<i  onclick="speak('${word}')" class="ri-volume-up-fill text-[20px] w-[35px] h-[35px] rounded-[50%] flex items-center justify-center bg-[#009688] cursor-pointer"></i>` : `<i onclick="speak('${word}')" class="ri-volume-up-fill text-[20px] w-[35px] h-[35px] rounded-[50%] flex items-center justify-center bg-[#009688] cursor-pointer"></i>`}
            </div>
          </div>
          <div>
            <h2 class="text-2xl font-[700] mt-[20px] mb-[10px]">Meanings :</h2>
            ${meaningsHTML}
          </div>
        `;

        // Hide loading screen and show result screen
        screenLoading.classList.add("hidden");
        screenResult.classList.remove("hidden");
        screenNotFound.classList.add("hidden");
        welcomeScreen.classList.add("hidden");
        screenResult.innerHTML = resultHTML;
        searchInput.value = "";
      })
      .catch((error) => {
        console.log(error);
        // Hide loading screen and show not found screen
        screenLoading.classList.add("hidden");
        screenResult.classList.add("hidden");
        welcomeScreen.classList.add("hidden");
        screenNotFound.classList.remove("hidden");
      });
  }
}

function playSound(url) {
  console.log("Playing sound from URL: ", url);
  let audio = new Audio(url);
  audio.play().catch((error) => {
    console.log("Error playing audio: ", error);
  });
}

function focusInput() { 
  searchBox.classList.add("active");
}

function blurInput(){
  searchBox.classList.remove("active");
}

function removeVali(){
  if(searchBox.classList.contains("required")){
    searchBox.classList.remove("required");
  }
}

function goOnYoutube(){
  window.open("https://www.youtube.com/channel/UCY2ZhM00ed3bW-nTJcyMYBg", "_blank");
}

function addClass(el){
  let elem = document.querySelector(el);
  elem.classList.add("active");
}

function removeClass(el){
  let elem = document.querySelector(el);
  elem.classList.remove("active");
}