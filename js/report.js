// Report Incident Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    const incidentForm = document.getElementById('incidentForm');
    
    if (incidentForm) {
        incidentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(incidentForm);
            const reportData = {};
            formData.forEach((value, key) => {
                reportData[key] = value;
            });
            
            // Add timestamp
            reportData.timestamp = new Date().toISOString();
            
            // Save report to localStorage (in a real app, this would go to a backend)
            saveReport(reportData);
            
            // Show success message
            showToast('Incident report submitted successfully. Thank you for making our community safer!', 'success');
            
            // Reset form
            incidentForm.reset();
        });
    }
});

// Save report to localStorage
function saveReport(report) {
    // Get existing reports or initialize empty array
    const existingReports = JSON.parse(localStorage.getItem('incidentReports')) || [];
    
    // Add new report
    existingReports.push(report);
    
    // Save back to localStorage
    localStorage.setItem('incidentReports', JSON.stringify(existingReports));
    
    // In a real app, you would also send this to your backend API
}