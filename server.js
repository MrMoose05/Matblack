document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('carForm');
    const submitBtn = document.getElementById('submitBtn');
    const loading = document.getElementById('loading');
    const success = document.getElementById('success');
    
    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Disable button and show loading state
        submitBtn.disabled = true;
        toggleStates(false, false, true);
        
        // Simulate API call/network request
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Hide form, show success message
            toggleStates(false, false, true);
            
            // Optional: reset form
            form.reset();
        } catch (error) {
            console.error('Submission failed:', error);
            alert('Something went wrong. Please try again.');
        }
    });
    
    // Helper function to toggle state visibility
    function toggleStates(showForm, showLoading, showSuccess) {
        document.querySelector('.form-state').classList.toggle('active', showForm);
        loading.classList.toggle('active', showLoading);
        success.classList.toggle('active', showSuccess);
    }
});
