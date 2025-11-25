function showLoading() {
    document.getElementById('loading').style.display = 'block';
    document.querySelector('.predict-btn').style.display = 'none';
}

// Add some interactivity
document.addEventListener('DOMContentLoaded', function () {
    const inputs = document.querySelectorAll('input[type="number"]');

    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.2s ease';
        });

        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'scale(1)';
        });
    });

    // Auto-fill some sample data for demo
    const sampleBtn = document.createElement('button');
    sampleBtn.innerHTML = '📝 Fill Sample Data';
    sampleBtn.type = 'button';
    sampleBtn.className = 'btn btn-primary px-5 py-2 w-50 shadow';

    // Button click handler
    sampleBtn.onclick = function () {
        fillSampleData();
    };

    // Get the form-container and append the button
    const formContainer = document.querySelector('#board');
    if (formContainer) {
        formContainer.appendChild(sampleBtn);
    } else {
        console.error('Form container not found!');
    }
});

function fillSampleData() {
    // Sample data for a developing country
    const sampleData = {
        'GDP_per_capita': 3500,
        'Education_Index': 0.55,
        'Urban_Population_Pct': 45,
        'Life_expectancy': 68,
        'Institutional_Strength_Base': 35
    };

    Object.keys(sampleData).forEach(key => {
        const input = document.getElementById(key);
        if (input) {
            input.value = sampleData[key];
            input.style.background = '#e8f5e8';
        }
    });
}

function stepInput(id, delta) {
    const input = document.getElementById(id);
    const step = parseFloat(input.step || 1);
    let value = parseFloat(input.value || 0);

    value += delta * step;

    if (input.min !== "") value = Math.max(value, parseFloat(input.min));
    if (input.max !== "") value = Math.min(value, parseFloat(input.max));

    input.value = value.toFixed(step < 1 ? 2 : 0);
}
