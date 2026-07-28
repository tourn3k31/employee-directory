const STORAGE_KEY = "employeeDirectory";

const employeeForm = document.getElementById("employeeForm");
const employeeIdInput = document.getElementById("employeeId");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const jobTitleInput = document.getElementById("jobTitle");
const departmentInput = document.getElementById("department");
const statusInput = document.getElementById("status");

const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const clearAllButton = document.getElementById("clearAllButton");

const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const statusFilter = document.getElementById("statusFilter");

const employeeTableBody = document.getElementById("employeeTableBody");
const emptyState = document.getElementById("emptyState");

const totalEmployees = document.getElementById("totalEmployees");
const activeEmployees = document.getElementById("activeEmployees");
const inactiveEmployees = document.getElementById("inactiveEmployees");
const departmentCount = document.getElementById("departmentCount");

let employees = loadEmployees();

function loadEmployees() {
    const savedEmployees = localStorage.getItem(STORAGE_KEY);

    if (!savedEmployees) {
        return [];
    }

    try {
        return JSON.parse(savedEmployees);
    } catch (error) {
        console.error("Unable to load employees:", error);
        return [];
    }
}

function saveEmployees() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

function generateEmployeeId() {
    const highestId = employees.reduce((highest, employee) => {
        return Math.max(highest, Number(employee.id));
    }, 0);

    return highestId + 1;
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function updateSummary() {
    totalEmployees.textContent = employees.length;

    activeEmployees.textContent = employees.filter(
        employee => employee.status === "Active"
    ).length;

    inactiveEmployees.textContent = employees.filter(
        employee => employee.status === "Inactive"
    ).length;

    const departments = new Set(
        employees.map(employee => employee.department)
    );

    departmentCount.textContent = departments.size;
}

function getFilteredEmployees() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedDepartment = departmentFilter.value;
    const selectedStatus = statusFilter.value;

    return employees.filter(employee => {
        const searchableText = [
            employee.firstName,
            employee.lastName,
            employee.email,
            employee.jobTitle,
            employee.department
        ]
            .join(" ")
            .toLowerCase();

        const matchesSearch = searchableText.includes(searchTerm);

        const matchesDepartment =
            selectedDepartment === "All" ||
            employee.department === selectedDepartment;

        const matchesStatus =
            selectedStatus === "All" ||
            employee.status === selectedStatus;

        return matchesSearch && matchesDepartment && matchesStatus;
    });
}

function renderEmployees() {
    const filteredEmployees = getFilteredEmployees();

    employeeTableBody.innerHTML = "";

    emptyState.classList.toggle(
        "hidden",
        filteredEmployees.length > 0
    );

    filteredEmployees.forEach(employee => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${employee.id}</td>

            <td>
                <span class="employee-name">
                    ${escapeHtml(employee.firstName)}
                    ${escapeHtml(employee.lastName)}
                </span>
            </td>

            <td>
                <a href="mailto:${escapeHtml(employee.email)}">
                    ${escapeHtml(employee.email)}
                </a>
            </td>

            <td>${escapeHtml(employee.jobTitle)}</td>

            <td>${escapeHtml(employee.department)}</td>

            <td>
                <span class="badge status-${employee.status.toLowerCase()}">
                    ${employee.status}
                </span>
            </td>

            <td>
                <div class="actions">
                    <button
                        type="button"
                        class="action-button edit-button"
                        data-action="edit"
                        data-id="${employee.id}">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="action-button delete-button"
                        data-action="delete"
                        data-id="${employee.id}">
                        Delete
                    </button>
                </div>
            </td>
        `;

        employeeTableBody.appendChild(row);
    });

    updateSummary();
}

function resetForm() {
    employeeForm.reset();
    employeeIdInput.value = "";
    statusInput.value = "Active";
    submitButton.textContent = "Add Employee";
    cancelEditButton.classList.add("hidden");
}

function startEditing(employeeId) {
    const employee = employees.find(
        item => item.id === employeeId
    );

    if (!employee) {
        return;
    }

    employeeIdInput.value = employee.id;
    firstNameInput.value = employee.firstName;
    lastNameInput.value = employee.lastName;
    emailInput.value = employee.email;
    jobTitleInput.value = employee.jobTitle;
    departmentInput.value = employee.department;
    statusInput.value = employee.status;

    submitButton.textContent = "Update Employee";
    cancelEditButton.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function deleteEmployee(employeeId) {
    const confirmed = window.confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmed) {
        return;
    }

    employees = employees.filter(
        employee => employee.id !== employeeId
    );

    saveEmployees();
    renderEmployees();

    if (Number(employeeIdInput.value) === employeeId) {
        resetForm();
    }
}

employeeForm.addEventListener("submit", event => {
    event.preventDefault();

    const existingEmployeeId = Number(employeeIdInput.value);

    const employeeData = {
        firstName: firstNameInput.value.trim(),
        lastName: lastNameInput.value.trim(),
        email: emailInput.value.trim().toLowerCase(),
        jobTitle: jobTitleInput.value.trim(),
        department: departmentInput.value,
        status: statusInput.value
    };

    if (
        !employeeData.firstName ||
        !employeeData.lastName ||
        !employeeData.email ||
        !employeeData.jobTitle ||
        !employeeData.department
    ) {
        window.alert("Please complete all required fields.");
        return;
    }

    const duplicateEmail = employees.some(employee => {
        return (
            employee.email === employeeData.email &&
            employee.id !== existingEmployeeId
        );
    });

    if (duplicateEmail) {
        window.alert("An employee with this email already exists.");
        return;
    }

    if (existingEmployeeId) {
        employees = employees.map(employee => {
            if (employee.id !== existingEmployeeId) {
                return employee;
            }

            return {
                ...employee,
                ...employeeData,
                updatedAt: new Date().toISOString()
            };
        });
    } else {
        employees.push({
            id: generateEmployeeId(),
            ...employeeData,
            createdAt: new Date().toISOString()
        });
    }

    saveEmployees();
    resetForm();
    renderEmployees();
});

employeeTableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const employeeId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "edit") {
        startEditing(employeeId);
    }

    if (action === "delete") {
        deleteEmployee(employeeId);
    }
});

cancelEditButton.addEventListener("click", resetForm);

clearAllButton.addEventListener("click", () => {
    if (employees.length === 0) {
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to delete all employee records?"
    );

    if (!confirmed) {
        return;
    }

    employees = [];
    saveEmployees();
    resetForm();
    renderEmployees();
});

searchInput.addEventListener("input", renderEmployees);
departmentFilter.addEventListener("change", renderEmployees);
statusFilter.addEventListener("change", renderEmployees);

renderEmployees();