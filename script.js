const menuToggle=document.querySelector('#menuToggle');const mainNav=document.querySelector('#mainNav');menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));document.querySelector('#year').textContent=new Date().getFullYear();const search=document.querySelector('#topicSearch');const cards=[...document.querySelectorAll('.topic-card')];const count=document.querySelector('#topicCount');const empty=document.querySelector('#noResults');search.addEventListener('input',()=>{const term=search.value.trim().toLowerCase();let shown=0;cards.forEach(card=>{const match=(card.dataset.search+' '+card.textContent).toLowerCase().includes(term);card.hidden=!match;if(match)shown++});count.textContent=String(shown).padStart(2,'0')+' TOPICS';empty.hidden=shown!==0});

const copyButton = document.querySelector("#copyNumber");

copyButton.addEventListener("click", async () => {
  const number = document
    .querySelector(".payment-number")
    .textContent.trim();

  await navigator.clipboard.writeText(number);

  copyButton.textContent = "Copied! ✓";
});

// TECHNOVA READ ALOUD FEATURE

const readButtons = document.querySelectorAll(".read-aloud");

readButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Stop any previous reading
        speechSynthesis.cancel();

        // Find the topic card
        const card = button.closest(".topic-card");

        // Get its heading and explanation
        const heading = card.querySelector("h3").textContent;
        const paragraph = card.querySelector("p").textContent;

        // Prepare the text for reading
        const speech = new SpeechSynthesisUtterance(
            heading + ". " + paragraph
        );

        // Set the voice settings
        speech.lang = "en-KE";
        speech.rate = 0.9;
        speech.pitch = 1;

        // Start reading
        speechSynthesis.speak(speech);
    });
});
