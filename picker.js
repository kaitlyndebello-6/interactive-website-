const recommendations = {
    coffee: {
        title: "Nitro cold brew",
        description: "Start with a smooth, cold coffee with a creamy finish."
    },
    smoothie: {
        title: "Fruit smoothie",
        description: "Try a cold blended smoothie when you want something fruity."
    },
    food: {
        title: "A lunch sandwich",
        description: "Browse the lunch menu for a sandwich to go with your drink."
    }
};

const choices = document.querySelector("#choices");
const suggestion = document.querySelector("#suggestion");
const description = document.querySelector("#description");

function showRecommendation() {
    const selected = choices.querySelector('input[name="craving"]:checked');
    const recommendation = recommendations[selected.value];
    suggestion.textContent = recommendation.title;
    description.textContent = recommendation.description;
}

choices.addEventListener("change", showRecommendation);
showRecommendation();
choices.hidden = false;
