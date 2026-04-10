// Waiting for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('suggest-meal').addEventListener('click', function() {
        // Getting all items
        let starters = [...document.querySelectorAll('#starters td:first-child')].map(cell => cell.textContent);
        let mains = [...document.querySelectorAll('#main td:first-child')].map(cell => cell.textContent);
        let desserts = [...document.querySelectorAll('#desserts td:first-child')].map(cell => cell.textContent);
        let drinks = [...document.querySelectorAll('#drinks li')].map(item => item.textContent.split('-')[0].trim());
        
        // Choosing random items
        let meal = [
            starters[Math.floor(Math.random() * starters.length)],
            mains[Math.floor(Math.random() * mains.length)],
            desserts[Math.floor(Math.random() * desserts.length)],
            drinks[Math.floor(Math.random() * drinks.length)]
        ];
        
        // Creating meal suggestions
        let suggestion = document.getElementById('meal-suggestion') || document.createElement('div');
        suggestion.id = 'meal-suggestion';
        suggestion.innerHTML = `Suggested Meal: ${meal[0]} + ${meal[1]} + ${meal[2]} + ${meal[3]}`;
        
        document.getElementById('suggest-meal').after(suggestion);
    });
});