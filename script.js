const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// 1. Professional Greetings
const doctorGreetings = [
  "Namaste. I am your virtual medical assistant. Please tell me, what health concerns are you facing today?",
  "Hello. I am here to assist you. Kindly describe your symptoms so I may guide you further.",
  "Good day. Please do not worry. Share your symptoms with me, and I will help you with the next steps."
];

// 2. Structured Medical Knowledge Base
const medicalResponses = {
  fever: `Based on your description, you may be running a fever.
  
**General Advice:**
• Monitor your temperature using a thermometer every 6 hours.
• Take adequate rest and stay hydrated with water and coconut water.
• You may have light meals like 'Khichdi' or porridge.
• Avoid cold water baths; use lukewarm sponging if needed.

**Red Flags:** If fever crosses 103°F, or if you experience severe headache, vomiting, or a skin rash, please visit a doctor immediately.`,

  cough: `It seems you have a cough/throat irritation.
  
**General Advice:**
• Try steam inhalation twice daily.
• Drink warm water and avoid chilled beverages or oily food.
• Gargling with warm salt water may provide relief.
• Honey and ginger tea is a helpful home remedy.

**Red Flags:** If you have difficulty breathing, chest pain, or if the cough lasts more than 2 weeks, a physical consultation is necessary.`,

  stomach: `This sounds like acidity or indigestion, which is quite common.
  
**General Advice:**
• Avoid spicy, fried, and outside food for the next 2 days.
• Drink buttermilk (Chaas) or coconut water to soothe the stomach.
• Eat small, frequent meals and do not lie down immediately after eating.

**Red Flags:** If the pain is severe, localized in the lower right side, or if you see blood in stools, please seek urgent medical care.`,

  bp: `Managing Blood Pressure requires a disciplined lifestyle.
  
**General Advice:**
• Strictly reduce salt intake in your diet.
• Engage in 30 minutes of light walking daily.
• Avoid stress and ensure 7-8 hours of sleep.
• Do not skip your prescribed medications.

**Red Flags:** If you experience a sudden blurring of vision, severe headache, or numbness in limbs, consult a hospital immediately.`,

  emergency: `**URGENT:** Your symptoms suggest a potential emergency. 
Please do not wait for an online response. Visit the nearest Hospital Emergency Room immediately or call 108.`
};

// 3. Helper: Add Message to UI
function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.innerHTML = text; // innerHTML used to render bold/breaks
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// 4. Main Response Logic
function getDoctorResponse(input) {
  const query = input.toLowerCase();

  // Emergency Check
  if (query.includes("chest pain") || query.includes("breathing") || query.includes("unconscious")) {
    return medicalResponses.emergency;
  }

  // Keyword Matching
  if (query.includes("fever") || query.includes("temperature")) return "I understand. " + medicalResponses.fever;
  if (query.includes("cough") || query.includes("cold") || query.includes("throat")) return "I see. " + medicalResponses.cough;
  if (query.includes("stomach") || query.includes("gastric") || query.includes("digestion")) return medicalResponses.stomach;
  if (query.includes("bp") || query.includes("blood pressure") || query.includes("hypertension")) return medicalResponses.bp;

  // Fallback Professional Response
  return `I have noted your concern. To provide better guidance, could you please specify:
1. Your **age and gender**?
2. **How long** have you been feeling this way?
3. Any existing conditions like **Diabetes or Asthma**?

In the meantime, please take adequate rest and avoid self-medication. 🙏`;
}

// 5. Interaction Logic
function handleSend() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  // Mock "Doctor is typing"
  const typing = document.createElement("div");
  typing.classList.add("message", "bot");
  typing.innerText = "Virtual assistant is reviewing....";
  chatBox.appendChild(typing);

  setTimeout(() => {
    typing.remove();
    const response = getDoctorResponse(text);
    addMessage(response, "bot");
  }, 1000);
}

sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keydown", (e) => { if (e.key === "Enter") handleSend(); });

// Initial Greeting
window.onload = () => {
  const randomGreeting = doctorGreetings[Math.floor(Math.random() * doctorGreetings.length)];
  addMessage(randomGreeting, "bot");
};