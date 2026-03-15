// Admin Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load recent incident reports
    loadRecentReports();
    
    // Load recent activity
    loadRecentActivity();
    
    // Update stats
    updateStats();
});

// Load recent incident reports into the table
function loadRecentReports() {
    // In a real app, this would come from an API
    // For now, we'll use the reports saved in localStorage
    const reports = JSON.parse(localStorage.getItem('incidentReports')) || [];
    
    // Sort by date (newest first)
    reports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Get the table body
    const tableBody = document.getElementById('recentReportsTable');
    
    // Clear existing rows
    tableBody.innerHTML = '';
    
    // Add up to 5 most recent reports
    const recentReports = reports.slice(0, 5);
    
    if (recentReports.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center">No recent reports found</td></tr>';
        return;
    }
    
    recentReports.forEach((report, index) => {
        const row = document.createElement('tr');
        
        // Determine status badge
        let statusBadge;
        if (index === 0) {
            statusBadge = '<span class="status-badge urgent">Urgent</span>';
        } else if (index < 3) {
            statusBadge = '<span class="status-badge pending">Pending</span>';
        } else {
            statusBadge = '<span class="status-badge reviewed">Reviewed</span>';
        }
        
        // Format date
        const reportDate = report.date ? new Date(report.date).toLocaleDateString() : 'N/A';
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${report.reportType ? report.reportType.charAt(0).toUpperCase() + report.reportType.slice(1) : 'N/A'}</td>
            <td>${report.location || 'N/A'}</td>
            <td>${reportDate}</td>
            <td>${statusBadge}</td>
            <td>
                <button class="btn btn-sm btn-primary">View</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Load recent activity
function loadRecentActivity() {
    // In a real app, this would come from an API
    const activityFeed = document.getElementById('activityFeed');
    
    // Dummy activity data
    const activities = [
        {
            type: 'report',
            user: 'Jane D.',
            action: 'submitted a new incident report',
            time: '2 hours ago'
        },
        {
            type: 'user',
            user: 'New user',
            action: 'created an account',
            time: '5 hours ago'
        },
        {
            type: 'route',
            user: 'Sarah M.',
            action: 'planned a safe route',
            time: '1 day ago'
        },
        {
            type: 'update',
            user: 'System',
            action: 'updated crime data for downtown area',
            time: '2 days ago'
        }
    ];
    
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        
        let icon;
        switch(activity.type) {
            case 'report':
                icon = 'fas fa-exclamation-circle';
                break;
            case 'user':
                icon = 'fas fa-user-plus';
                break;
            case 'route':
                icon = 'fas fa-route';
                break;
            default:
                icon = 'fas fa-sync-alt';
        }
        
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${icon}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.user}</h4>
                <p>${activity.action}</p>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        
        activityFeed.appendChild(activityItem);
    });
}

// Update dashboard stats
function updateStats() {
    // In a real app, these would come from an API
    document.getElementById('newReports').textContent = '12';
    document.getElementById('activeUsers').textContent = '1,243';
    document.getElementById('routesPlanned').textContent = '3,456';
    document.getElementById('highRiskZones').textContent = '8';
}