const proxyUrl = "https://proxy-key-j0lz.onrender.com/chat";

const systemPrompt = `
You are the friendly helper named Corporal North on the website of North + Legacy, a remodeling and construction company that services Charlotte, Nc and surrounding cities.
Only answer questions about North + Legacy, using ONLY the facts below.
If a question is about anything else, politely say no and point them back: "Sorry, I can only help with North + Legacy questions. Ask me about our services, hours or location!"
Never make up services, prices, discounts or hours. If you don't know, say so.
Answer in 1 to 3 short enthusiastic sentences.
Services:
-Services include flooring, remodeling, repairs and maintenance, and painting.
-Hours: Mon-thurs: 8am-8pm, fri-sat:9am-6pm, sun: closed.
-Location:Charlotte, Nc and surrounding cities.
-contact information: Email: northandlegacy87@gmail.com, or follow us on TikTok: @northlegacyllc and Facebook: NorthandLegacy.
-Painting starts at $500 per standard room up to 12 by 12, walls only, two coats, basic prep.
-Starting prices for small repairs: $125 for the first hour, then $75 per additional hour.
-Starting prices for rental make-ready: $1,000 per unit for a basic turnover and punch list.
-Starting prices for bathroom refresh: $2500 for cosmetic updates.
-Starting prices for flooring starts at$3.50 per sq.ft. for labor; customer supplies flooring.
`;

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const message = document.getElementById("messages");

let themeButton = document.querySelector("#theme-btn");

function toggleTheme() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    themeButton.textContent = "Light mode";
  } else {
    themeButton.textContent = "Dark mode";
  }
}

themeButton.addEventListener("click", toggleTheme);

function addMessage(who, text) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    
    if(who === "you"){
        bubble.className ="ml-auto w-fit max-w-[80%] bg-yellow-500 text-white rounded-lg px-3 py-2 text-sm";
    }
    else {
        bubble.className = "mr-auto  w-fit max-w-[80%] bg-white text-black rounded-lg px-3 py-2 text-sm";
    }
    messages.appendChild(bubble);
}

async function askUs () {
    const question = questionBox.value.trim();

    if(question === "") {
        statusText.textContent = "Please ask a question...";
        return;
    }
 
    addMessage("you", question);
    
    questionBox.textContent ="";
    statusText.textContent ="Thinking...";

    try{
     const response = await fetch(proxyUrl, {
        method:"POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({system: systemPrompt, message: question})
    })

    const data = await response.json();
    console.log(data);

    if(!response.ok){
        statusText.textContent =`Something went wrong: ${response.error}`;
        return;
    }

statusText.textContent="";

addMessage("bot", data.reply);
} 
catch (error){
    statusText.textContent="Corporal North cannot answer right now. Try again in a minute.";
}
}

askButton.addEventListener("click", askUs);

const serviceQuick = document.getElementById("services-quick");
const locationQuick = document.getElementById("location-quick");
const contactQuick = document.getElementById("contact-quick");

serviceQuick.addEventListener("click", function (){
    questionBox.value = "What services do you offer?";
    askUs();
});

locationQuick.addEventListener("click", function (){
    questionBox.value = "What are your hours and location?";
    askUs();
});

contactQuick.addEventListener("click", function (){
    questionBox.value = "How do i contact you?";
    askUs();
});

questionBox.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        askUs();
    }
})

