// ============================================
// Add Employee - Modal + Form Validation
// ============================================

// --- Modal Open / Close ---

function openEmployeeModal() {
    // Reset form and validation state
    var form = document.getElementById('employeeForm');
    if (form) {
        form.reset();
        $(form).find('.is-invalid').removeClass('is-invalid');
        $(form).find('.is-valid').removeClass('is-valid');
        $(form).find('.text-danger').text('');
        $('#statusLabel').text('Active');
        // Reset join date to today
        $('#JoinDate').val(new Date().toISOString().split('T')[0]);
    }

    // Reset city dropdown to disabled state
    var citySelect = document.getElementById('CityId');
    citySelect.disabled = true;
    citySelect.title = 'Please select state first';
    citySelect.innerHTML = '<option value="">Select City...</option>';

    // Load dynamic dropdown data
    loadStates();
    loadSkills();

    document.getElementById('modalBackdrop').classList.add('show');
    document.getElementById('employeeModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeEmployeeModal() {
    document.getElementById('modalBackdrop').classList.remove('show');
    document.getElementById('employeeModal').classList.remove('show');
    document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeEmployeeModal();
});

// --- Dynamic Dropdown Loaders ---

function loadStates() {
    $.ajax({
        url: '/Dashboard/GetStates',
        type: 'GET',
        dataType: 'json',
        success: function (data) {
            var stateSelect = $('#StateId');
            stateSelect.html('<option value="">Select State...</option>');
            $.each(data, function (i, state) {
                stateSelect.append('<option value="' + state.stateId + '">' + state.stateName + '</option>');
            });
        },
        error: function () {
            console.error('Failed to load states');
        }
    });
}

function loadSkills() {
    $.ajax({
        url: '/Dashboard/GetSkills',
        type: 'GET',
        dataType: 'json',
        success: function (data) {
            var skillSelect = $('#SkillIds');
            skillSelect.html('');
            $.each(data, function (i, skill) {
                skillSelect.append('<option value="' + skill.skillId + '">' + skill.skillName + '</option>');
            });
        },
        error: function () {
            console.error('Failed to load skills');
        }
    });
}

function onStateChange() {
    // First validate the state selection
    validateState();

    var stateId = $('#StateId').val();
    var citySelect = $('#CityId');

    if (stateId && stateId !== '') {
        // State is selected — load cities
        $.ajax({
            url: '/Dashboard/GetCitiesByState',
            type: 'GET',
            data: { stateId: stateId },
            dataType: 'json',
            success: function (data) {
                citySelect.html('<option value="">Select City...</option>');
                $.each(data, function (i, city) {
                    citySelect.append('<option value="' + city.cityId + '">' + city.cityName + '</option>');
                });
                // Enable city dropdown
                citySelect.prop('disabled', false);
                citySelect.attr('title', '');
            },
            error: function () {
                console.error('Failed to load cities');
            }
        });
    } else {
        // No state selected — disable city and show tooltip
        citySelect.html('<option value="">Select City...</option>');
        citySelect.prop('disabled', true);
        citySelect.attr('title', 'Please select state first');
        citySelect.removeClass('is-valid is-invalid');
        $('#cityError').text('');
    }
}

// --- Individual Field Validators (oninput / onchange) ---

function validateFirstName() {
    let val = $("#FirstName").val();
    if (val.trim() === "") {
        $("#firstNameError").text("First name is required");
        $("#FirstName").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#firstNameError").text("");
        $("#FirstName").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateLastName() {
    let val = $("#LastName").val();
    if (val.trim() === "") {
        $("#lastNameError").text("Last name is required");
        $("#LastName").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#lastNameError").text("");
        $("#LastName").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateEmployeeEmail() {
    let val = $("#Email").val();
    let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (val.trim() === "") {
        $("#empEmailError").text("Email is required");
        $("#Email").addClass("is-invalid").removeClass("is-valid");
        return false;
    }
    if (!pattern.test(val)) {
        $("#empEmailError").text("Please enter a valid email address");
        $("#Email").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#empEmailError").text("");
        $("#Email").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validatePhone() {
    let val = $("#PhoneNumber").val();
    let pattern = /^[0-9]{10}$/;

    if (val.trim() === "") {
        $("#phoneError").text("Mobile number is required");
        $("#PhoneNumber").addClass("is-invalid").removeClass("is-valid");
        return false;
    }
    if (!pattern.test(val)) {
        $("#phoneError").text("Please enter a valid 10-digit mobile number");
        $("#PhoneNumber").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#phoneError").text("");
        $("#PhoneNumber").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateJoinDate() {
    let val = $("#JoinDate").val();
    if (val === "" || val == null) {
        $("#joinDateError").text("Date of joining is required");
        $("#JoinDate").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#joinDateError").text("");
        $("#JoinDate").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateDepartment() {
    let val = $("#DepartmentId").val();
    if (val === "" || val === "0" || val == null) {
        $("#departmentError").text("Please select a department");
        $("#DepartmentId").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#departmentError").text("");
        $("#DepartmentId").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateState() {
    let val = $("#StateId").val();
    if (val === "" || val === "0" || val == null) {
        $("#stateError").text("Please select a state");
        $("#StateId").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#stateError").text("");
        $("#StateId").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateCity() {
    let val = $("#CityId").val();
    if (val === "" || val === "0" || val == null) {
        $("#cityError").text("Please select a city");
        $("#CityId").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#cityError").text("");
        $("#CityId").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

function validateSkill() {
    var selectedSkills = $('#SkillIds').val();
    if (!selectedSkills || selectedSkills.length === 0) {
        $("#skillError").text("Please select at least one skill");
        $("#SkillIds").addClass("is-invalid").removeClass("is-valid");
        return false;
    } else {
        $("#skillError").text("");
        $("#SkillIds").removeClass("is-invalid").addClass("is-valid");
        return true;
    }
}

// --- Form Submit Validation ---

$("#employeeForm").submit(function (e) {
    let valid = true;

    if (!validateFirstName()) valid = false;
    if (!validateLastName()) valid = false;
    if (!validateEmployeeEmail()) valid = false;
    if (!validatePhone()) valid = false;
    if (!validateJoinDate()) valid = false;
    if (!validateDepartment()) valid = false;
    if (!validateState()) valid = false;
    if (!validateCity()) valid = false;
    if (!validateSkill()) valid = false;

    if (!valid) {
        e.preventDefault();
    }
});

// --- Live Input Listeners ---

$(document).ready(function () {
    $("#FirstName").on("input", function () {
        validateFirstName();
    });

    $("#LastName").on("input", function () {
        validateLastName();
    });

    $("#Email").on("input", function () {
        validateEmployeeEmail();
    });

    $("#PhoneNumber").on("input", function () {
        validatePhone();
    });

    $("#JoinDate").on("input change", function () {
        validateJoinDate();
    });

    $("#DepartmentId").on("change", function () {
        validateDepartment();
    });

    $("#StateId").on("change", function () {
        onStateChange();
    });

    $("#CityId").on("change", function () {
        validateCity();
    });

    $("#SkillIds").on("change", function () {
        validateSkill();
    });

    // Toggle status label
    $("#IsActiveSwitch").on("change", function () {
        $("#statusLabel").text(this.checked ? "Active" : "Inactive");
    });
});
