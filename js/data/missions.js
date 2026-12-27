/* Spanish Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
/* Spoken missions for the AI tutor: a situation, and three things to get done in it. worker/src/worker.js holds the
 * same ids with what the AI is told; tests/workertest.js checks that the two agree.
 * scene: the chat scene that is closest. theme: whose conversation prepares for it. en: [title, where you are, goal, goal, goal]. */
(function (g) {
  "use strict";
  g.MISSIONS = [
    { id: "neighbor", icon: "👋", scene: "meet", theme: "hello", en: ["Meet a neighbor", "Someone has just moved in next door.", "Say hello and tell them your name", "Find out where they are from", "Say goodbye politely"] },
    { id: "mango", icon: "🥭", scene: "market", theme: "market", en: ["Mangoes for less", "You are at a market stall. The mangoes cost 50 pesos a kilo.", "Ask the price", "Get the price down to 40 pesos or less", "Say how many you want"] },
    { id: "lunch", icon: "🌮", scene: "food", theme: "restaurant", en: ["Lunch, not spicy", "You sit down in a small restaurant.", "Order a dish and a drink", "Say you don't want it spicy", "Ask for the bill"] },
    { id: "station", icon: "🚌", scene: "directions", theme: "travel", en: ["Find the bus station", "You are lost, and your bus leaves soon.", "Ask where the station is", "Find out how far it is", "Repeat the way back to be sure"] },
    { id: "taxi", icon: "🚕", scene: "directions", theme: "transport", en: ["Taxi to the airport", "You get into a taxi with a big suitcase.", "Say where you are going", "Ask how much it will cost", "Tell the driver where to stop"] },
    { id: "doctor", icon: "🩺", scene: "doctor", theme: "health", en: ["At the doctor's", "You do not feel well.", "Say what hurts", "Say how long it has hurt", "Ask how often to take the medicine"] },
    { id: "room", icon: "🏨", scene: "hotel", theme: "hotel", en: ["A room with a problem", "You arrive at your hotel, tired.", "Say you have a booking", "Ask for the Wi-Fi password", "Say that something in the room is broken"] },
    { id: "plans", icon: "📞", scene: "friend", theme: "phone", en: ["Change of plans", "You were going to see a friend on Friday. You call them.", "Say you can't come on Friday", "Suggest another day", "Agree on a time and a place"] },
    { id: "rent", icon: "🔑", scene: "friend", theme: "renting", en: ["Rent a room", "You call the owner of an apartment you saw online.", "Ask how much the rent is", "Find out whether water and electricity are included", "Set a time to see it"] },
    { id: "interview", icon: "💼", scene: "friend", theme: "work", en: ["A job interview", "A small company has invited you to talk.", "Say what you have done before", "Say why you want this job", "Ask a question about the work"] },
  ];
})(typeof window !== "undefined" ? window : globalThis);
