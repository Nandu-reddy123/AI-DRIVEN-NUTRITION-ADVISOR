const nutritionForm = document.getElementById('nutritionForm');
const resultDiv = document.getElementById('result');
const recommendationText = document.getElementById('recommendationText');

// Function to calculate BMR (Basal Metabolic Rate) using the Harris-Benedict formula
function calculateBMR(gender, weight, height, age) {
    if (gender === 'male') {
        return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
}

// Function to calculate daily calorie needs based on activity level
function calculateCalories(bmr, activityLevel) {
    const activityFactors = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'extraActive': 1.9
    };
    return bmr * activityFactors[activityLevel];
}

// Function to generate AI-like recommendations based on caloric needs
function generateRecommendation(calories) {
    const proteinPercentage = 0.25; // 25% of daily calories should come from protein
    const carbPercentage = 0.50;    // 50% of daily calories from carbs
    const fatPercentage = 0.25;     // 25% of daily calories from fats

    const proteinCalories = calories * proteinPercentage;
    const carbCalories = calories * carbPercentage;
    const fatCalories = calories * fatPercentage;

    // Convert calories to grams
    const proteinGrams = proteinCalories / 4;
    const carbGrams = carbCalories / 4;
    const fatGrams = fatCalories / 9;

    return `Based on your inputs, your daily caloric needs are approximately ${Math.round(calories)} kcal.
For optimal health and performance, your macronutrient breakdown should be:
- Protein: ${Math.round(proteinGrams)}g (about ${Math.round(proteinCalories)} kcal)
- Carbohydrates: ${Math.round(carbGrams)}g (about ${Math.round(carbCalories)} kcal)
- Fats: ${Math.round(fatGrams)}g (about ${Math.round(fatCalories)} kcal)

To maintain your current weight, aim for this calorie intake. For weight loss, consider reducing by 500 kcal/day, and for weight gain, add 500 kcal/day.

Don't forget to stay hydrated and include plenty of whole foods like vegetables, lean proteins, and healthy fats in your diet.`;
}

nutritionForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Collect user inputs
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activityLevel = document.getElementById('activityLevel').value;

    // Validate inputs
    if (isNaN(age) || age <= 0 || isNaN(weight) || weight <= 0 || isNaN(height) || height <= 0) {
        alert('Please enter valid positive numbers for age, weight, and height.');
        return;
    }

    // Calculate BMR and daily calorie needs
    const bmr = calculateBMR(gender, weight, height, age);
    const dailyCalories = calculateCalories(bmr, activityLevel);

    // Generate the recommendation
    const recommendation = generateRecommendation(dailyCalories);

    // Display the recommendation
    recommendationText.textContent = recommendation;
    resultDiv.classList.remove('hidden');
});