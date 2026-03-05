// ============================================
// DataTable Initialization - Employee Table
// ============================================

$(document).ready(function () {
    $('#employeeTable').DataTable({
        scrollX: true,
        autoWidth: false,
        pageLength: 5,
        lengthMenu: [5, 10, 25],
        language: {
            search: "Search:",
            lengthMenu: "_MENU_ entries per page"
        }
    });
});
