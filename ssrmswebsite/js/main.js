document.addEventListener('DOMContentLoaded', function() {
    // Get user safely
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');

    if (user && user.username) {
        document.getElementById('userName').textContent = user.username;
        document.getElementById('userRole').textContent = `Role: ${user.role.charAt(0).toUpperCase() + user.role.slice(1)}`;

        updateStats(user.role);
        updateActions(user.role);
    }

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    });

    // Action card click alerts
    document.querySelectorAll('.action-card').forEach(card => {
        card.addEventListener('click', function() {
            const action = this.id;
            alert(`Action: ${action.replace(/([A-Z])/g, ' $1').trim()} - This feature would be implemented in the full application`);
        });
    });
});

// Update dashboard stats
function updateStats(role) {
    const stats = {
        studentCount: role === 'admin' ? 245 : (role === 'teacher' ? 35 : 'N/A'),
        teacherCount: role === 'admin' ? 15 : 'N/A',
        subjectCount: role === 'admin' ? 12 : (role === 'teacher' ? 4 : 6),
        resultCount: role === 'admin' ? 1247 : (role === 'teacher' ? 210 : 12)
    };

    document.getElementById('studentCount').textContent = stats.studentCount;
    document.getElementById('teacherCount').textContent = stats.teacherCount;
    document.getElementById('subjectCount').textContent = stats.subjectCount;
    document.getElementById('resultCount').textContent = stats.resultCount;
}

// Hide/show actions based on role
function updateActions(role) {
    const actions = document.querySelectorAll('.action-card');

    actions.forEach(action => {
        const id = action.id;
        if (
            (role === 'student' && ['manageStudents','manageTeachers','enterMarks','systemSettings'].includes(id)) ||
            (role === 'teacher' && ['manageStudents','manageTeachers','systemSettings'].includes(id))
        ) {
            action.style.display = 'none';
        }
    });
}
