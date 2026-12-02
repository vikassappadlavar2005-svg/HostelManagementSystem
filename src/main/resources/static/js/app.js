// ===================================================================
// HOSTEL MANAGEMENT SYSTEM - FRONTEND REST API INTEGRATION
// ===================================================================

const API_BASE_URL = "/api/v1/hostel-students";

// In-memory cache synced strictly from MySQL backend responses
let cachedStudents = [];
let studentIdPendingDelete = null;

// Section Titles Map
const SECTION_TITLES = {
    dashboardSection: "Dashboard Overview",
    studentsSection: "Student Management",
    addStudentSection: "Add New Student",
    roomsSection: "Room Management",
    feesSection: "Fee Management",
    reportsSection: "Hostel Reports"
};

// Bootstrap Modal instances
let editStudentModalInstance = null;
let deleteConfirmModalInstance = null;

document.addEventListener("DOMContentLoaded", () => {
    initializeDateDisplay();
    initializeDateInputBounds();
    initializeNavigation();
    initializeModals();
    initializeEventListeners();
    refreshAllData();
});

// -------------------------------------------------------------------
// 1. INITIALIZATION & NAVIGATION
// -------------------------------------------------------------------
function getTodayIsoDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function initializeDateDisplay() {
    const dateEl = document.getElementById("currentDateDisplay");
    if (dateEl) {
        const now = new Date();
        dateEl.textContent = now.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }
}

// Enforce 4-digit year (1900 to today) on Add & Edit Admission Date inputs
function initializeDateInputBounds() {
    const todayIso = getTodayIsoDate();
    ["addAdmissionDate", "editAdmissionDate"].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.setAttribute("min", "1900-01-01");
            el.setAttribute("max", todayIso);
        }
    });
}

function initializeNavigation() {
    const navLinks = document.querySelectorAll("#sidebarNav .nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const targetSection = link.getAttribute("data-section");
            navigateToSection(targetSection);
            closeMobileSidebar();
        });
    });

    const openBtn = document.getElementById("openSidebarBtn");
    const closeBtn = document.getElementById("closeSidebarBtn");
    const backdrop = document.getElementById("sidebarBackdrop");

    if (openBtn) openBtn.addEventListener("click", openMobileSidebar);
    if (closeBtn) closeBtn.addEventListener("click", closeMobileSidebar);
    if (backdrop) backdrop.addEventListener("click", closeMobileSidebar);
}

function navigateToSection(sectionId) {
    document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add("active");

    document.querySelectorAll("#sidebarNav .nav-link").forEach(link => {
        link.classList.toggle("active", link.getAttribute("data-section") === sectionId);
    });

    const titleEl = document.getElementById("headerPageTitle");
    if (titleEl && SECTION_TITLES[sectionId]) {
        titleEl.textContent = SECTION_TITLES[sectionId];
    }

    if (sectionId === "reportsSection") {
        loadPendingFeesReport();
    }
}

function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("show");
    document.getElementById("sidebarBackdrop").classList.add("show");
}

function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("show");
    document.getElementById("sidebarBackdrop").classList.remove("show");
}

function initializeModals() {
    const editEl = document.getElementById("editStudentModal");
    const delEl = document.getElementById("deleteConfirmModal");
    if (editEl) editStudentModalInstance = new bootstrap.Modal(editEl);
    if (delEl) deleteConfirmModalInstance = new bootstrap.Modal(delEl);
}

function initializeEventListeners() {
    // Add Student Form Submit
    const addForm = document.getElementById("addStudentForm");
    if (addForm) {
        addForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            await addStudent();
        });
        document.getElementById("resetAddFormBtn").addEventListener("click", () => {
            addForm.classList.remove("was-validated");
        });
    }

    // Edit Student Form Submit
    const editForm = document.getElementById("editStudentForm");
    if (editForm) {
        editForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            await updateStudent();
        });
    }

    // Confirm Delete Button
    const confirmDelBtn = document.getElementById("confirmDeleteBtn");
    if (confirmDelBtn) {
        confirmDelBtn.addEventListener("click", async () => {
            if (studentIdPendingDelete !== null) {
                await deleteStudent(studentIdPendingDelete);
                studentIdPendingDelete = null;
                deleteConfirmModalInstance.hide();
            }
        });
    }

    // Refresh Students Button
    const refreshBtn = document.getElementById("refreshStudentsBtn");
    if (refreshBtn) {
        refreshBtn.addEventListener("click", () => loadStudents(true));
    }

    // Local Search Filter (ID or Name)
    const searchInput = document.getElementById("studentSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => searchStudents(e.target.value));
    }

    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            document.getElementById("studentSearchInput").value = "";
            document.getElementById("exactIdSearchInput").value = "";
            renderStudentsTable(cachedStudents);
        });
    }

    // Exact Student ID Lookup via Backend API
    const fetchByIdBtn = document.getElementById("fetchByIdBtn");
    if (fetchByIdBtn) {
        fetchByIdBtn.addEventListener("click", async () => {
            const idVal = document.getElementById("exactIdSearchInput").value.trim();
            if (!idVal) {
                renderStudentsTable(cachedStudents);
                return;
            }
            const student = await getStudentById(idVal);
            if (student) {
                renderStudentsTable([student]);
                showAlert(`Found student #${student.studentId}: ${student.studentName}`, "success");
            }
        });
    }

    // Room Report Form
    const roomForm = document.getElementById("roomSearchForm");
    if (roomForm) {
        roomForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            await loadRoomReport();
        });
    }

    // Fee Management Filter Buttons
    const showAllFeesBtn = document.getElementById("showAllFeesBtn");
    const showPendingOnlyBtn = document.getElementById("showPendingOnlyBtn");
    if (showAllFeesBtn && showPendingOnlyBtn) {
        showAllFeesBtn.addEventListener("click", () => {
            showAllFeesBtn.classList.add("active", "btn-indigo");
            showAllFeesBtn.classList.remove("btn-outline-indigo");
            showPendingOnlyBtn.classList.remove("active", "btn-indigo");
            showPendingOnlyBtn.classList.add("btn-outline-indigo");
            renderFeeLedgerTable(cachedStudents);
        });

        showPendingOnlyBtn.addEventListener("click", async () => {
            showPendingOnlyBtn.classList.add("active", "btn-indigo");
            showPendingOnlyBtn.classList.remove("btn-outline-indigo");
            showAllFeesBtn.classList.remove("active", "btn-indigo");
            showAllFeesBtn.classList.add("btn-outline-indigo");
            const pendingStudents = await fetchPendingFeesFromApi();
            renderFeeLedgerTable(pendingStudents);
        });
    }

    // Admission Date Report Form
    const admissionForm = document.getElementById("admissionReportForm");
    if (admissionForm) {
        admissionForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            await loadAdmissionReport();
        });
    }
}

// -------------------------------------------------------------------
// 2. CORE CRUD & REPORT API FUNCTIONS
// -------------------------------------------------------------------

async function refreshAllData() {
    await loadStudents(false);
    await loadPendingFeesReport();
}

// B. DISPLAY ALL STUDENTS
async function loadStudents(notify = false) {
    setLoading(true);
    try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) {
            throw await extractApiError(response);
        }
        const students = await response.json();
        cachedStudents = Array.isArray(students) ? students : [];

        renderStudentsTable(cachedStudents);
        renderDashboardRecentTable(cachedStudents);
        renderFeeLedgerTable(cachedStudents);
        loadDashboardStatistics(cachedStudents);

        if (notify) {
            showAlert("Student directory refreshed from MySQL database.", "success");
        }
    } catch (error) {
        showAlert(error.message || "Failed to load students from backend.", "danger");
        renderEmptyTable("studentsTableBody", 7, "Unable to load students. Verify Spring Boot & MySQL are running.");
    } finally {
        setLoading(false);
    }
}

// A. ADD STUDENT
async function addStudent() {
    const form = document.getElementById("addStudentForm");
    const payload = {
        studentName: document.getElementById("addStudentName").value.trim(),
        roomNumber: document.getElementById("addRoomNumber").value.trim(),
        admissionDate: document.getElementById("addAdmissionDate").value,
        feesPaid: parseFloat(document.getElementById("addFeesPaid").value),
        pendingFees: parseFloat(document.getElementById("addPendingFees").value)
    };

    if (!validateClientPayload(payload, form)) {
        return;
    }

    setLoading(true);
    try {
        const response = await fetch(API_BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw await extractApiError(response);
        }

        const created = await response.json();
        form.reset();
        form.classList.remove("was-validated");

        showAlert(`Student "${created.studentName}" added successfully with Student ID #${created.studentId}.`, "success");
        await refreshAllData();
        navigateToSection("studentsSection");
    } catch (error) {
        showAlert(error.message || "Failed to add student.", "danger");
    } finally {
        setLoading(false);
    }
}

// C. SEARCH STUDENT BY ID
async function getStudentById(id) {
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(id)}`);
        if (!response.ok) {
            throw await extractApiError(response);
        }
        return await response.json();
    } catch (error) {
        showAlert(error.message || `Student with ID ${id} not found.`, "danger");
        return null;
    } finally {
        setLoading(false);
    }
}

// Open Edit Modal & Populate via GET /{id}
async function openEditModal(studentId) {
    const student = await getStudentById(studentId);
    if (!student) return;

    document.getElementById("editStudentId").value = student.studentId;
    document.getElementById("editStudentName").value = student.studentName;
    document.getElementById("editRoomNumber").value = student.roomNumber;
    document.getElementById("editAdmissionDate").value = student.admissionDate;
    document.getElementById("editFeesPaid").value = Number(student.feesPaid).toFixed(2);
    document.getElementById("editPendingFees").value = Number(student.pendingFees).toFixed(2);

    const editForm = document.getElementById("editStudentForm");
    editForm.classList.remove("was-validated");
    editStudentModalInstance.show();
}

// D. UPDATE STUDENT
async function updateStudent() {
    const form = document.getElementById("editStudentForm");
    const studentId = document.getElementById("editStudentId").value;

    const payload = {
        studentName: document.getElementById("editStudentName").value.trim(),
        roomNumber: document.getElementById("editRoomNumber").value.trim(),
        admissionDate: document.getElementById("editAdmissionDate").value,
        feesPaid: parseFloat(document.getElementById("editFeesPaid").value),
        pendingFees: parseFloat(document.getElementById("editPendingFees").value)
    };

    if (!validateClientPayload(payload, form)) {
        return;
    }

    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(studentId)}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw await extractApiError(response);
        }

        const updated = await response.json();
        editStudentModalInstance.hide();
        showAlert(`Student #${updated.studentId} (${updated.studentName}) updated successfully.`, "success");
        await refreshAllData();
    } catch (error) {
        showAlert(error.message || "Failed to update student record.", "danger");
    } finally {
        setLoading(false);
    }
}

// Open Delete Modal
function promptDeleteStudent(studentId, studentName) {
    studentIdPendingDelete = studentId;
    document.getElementById("deleteConfirmText").textContent =
        `Are you sure you want to delete ${studentName} (ID #${studentId})? This action cannot be undone.`;
    deleteConfirmModalInstance.show();
}

// E. DELETE STUDENT (Handles 204 No Content without calling response.json())
async function deleteStudent(studentId) {
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/${encodeURIComponent(studentId)}`, {
            method: "DELETE"
        });

        if (response.status === 204) {
            showAlert(`Student ID #${studentId} deleted successfully.`, "success");
            await refreshAllData();
            return;
        }

        if (!response.ok) {
            throw await extractApiError(response);
        }
    } catch (error) {
        showAlert(error.message || "Failed to delete student.", "danger");
    } finally {
        setLoading(false);
    }
}

// DASHBOARD STATISTICS
function loadDashboardStatistics(students) {
    const totalStudents = students.length;
    const distinctRooms = new Set(students.map(s => String(s.roomNumber).trim().toUpperCase()));
    const studentsWithPending = students.filter(s => Number(s.pendingFees) > 0);

    const totalCollected = students.reduce((sum, s) => sum + Number(s.feesPaid || 0), 0);
    const totalPending = students.reduce((sum, s) => sum + Number(s.pendingFees || 0), 0);

    document.getElementById("statTotalStudents").textContent = totalStudents;
    document.getElementById("statRoomsOccupied").textContent = distinctRooms.size;
    document.getElementById("statPendingCount").textContent = studentsWithPending.length;
    document.getElementById("statTotalCollected").textContent = formatCurrency(totalCollected);
    document.getElementById("statTotalPending").textContent = formatCurrency(totalPending);

    document.getElementById("feeTabCollected").textContent = formatCurrency(totalCollected);
    document.getElementById("feeTabPending").textContent = formatCurrency(totalPending);
    document.getElementById("feeTabDefaulterCount").textContent = studentsWithPending.length;
}

// F. PENDING FEES REPORT
async function fetchPendingFeesFromApi() {
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/reports/pending-fees`);
        if (!response.ok) {
            throw await extractApiError(response);
        }
        return await response.json();
    } catch (error) {
        showAlert(error.message || "Failed to load pending fees report.", "danger");
        return [];
    } finally {
        setLoading(false);
    }
}

async function loadPendingFeesReport() {
    const pendingList = await fetchPendingFeesFromApi();
    renderReportRows("reportsPendingTableBody", pendingList, "No students have pending fees. All accounts are settled.");
}

// G. ROOM REPORT
async function loadRoomReport() {
    const roomInput = document.getElementById("roomNumberInput").value.trim();
    const roomRegex = /^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$/;

    if (!roomInput || !roomRegex.test(roomInput)) {
        showAlert("Please enter a valid positive room number (e.g., 101 or A-204).", "warning");
        return;
    }

    const params = new URLSearchParams({ roomNo: roomInput });
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/reports/room?${params.toString()}`);
        if (!response.ok) {
            throw await extractApiError(response);
        }
        const occupants = await response.json();
        document.getElementById("roomOccupantCount").textContent = occupants.length;
        renderReportRows(
            "roomReportTableBody",
            occupants,
            `No students found assigned to Room "${escapeHtml(roomInput)}".`
        );
    } catch (error) {
        showAlert(error.message || "Error fetching room report.", "danger");
    } finally {
        setLoading(false);
    }
}

// H. ADMISSION DATE REPORT
async function loadAdmissionReport() {
    const start = document.getElementById("reportStartDate").value;
    const end = document.getElementById("reportEndDate").value;
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

    if (!start || !end || !dateRegex.test(start) || !dateRegex.test(end)) {
        showAlert("Please select valid 4-digit year dates for both Start Date and End Date.", "warning");
        return;
    }
    if (start > end) {
        showAlert("Start Date cannot be after End Date.", "warning");
        return;
    }

    const params = new URLSearchParams({ start, end });
    setLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/reports/admissions?${params.toString()}`);
        if (!response.ok) {
            throw await extractApiError(response);
        }
        const admittedStudents = await response.json();
        renderReportRows(
            "admissionReportTableBody",
            admittedStudents,
            `No admissions recorded between ${start} and ${end}.`
        );
        showAlert(`Admission report generated: ${admittedStudents.length} record(s) found.`, "success");
    } catch (error) {
        showAlert(error.message || "Error generating admission report.", "danger");
    } finally {
        setLoading(false);
    }
}

// LOCAL CLIENT-SIDE SEARCH FILTER BY ID OR NAME
function searchStudents(query) {
    const term = query.trim().toLowerCase();
    if (!term) {
        renderStudentsTable(cachedStudents);
        return;
    }
    const filtered = cachedStudents.filter(s =>
        String(s.studentId).includes(term) ||
        (s.studentName && s.studentName.toLowerCase().includes(term))
    );
    renderStudentsTable(filtered);
}

// -------------------------------------------------------------------
// 3. UI RENDERING HELPERS
// -------------------------------------------------------------------

function renderStudentsTable(students) {
    const tbody = document.getElementById("studentsTableBody");
    if (!tbody) return;

    if (!students || students.length === 0) {
        renderEmptyTable("studentsTableBody", 7, "No hostel student records found.");
        return;
    }

    tbody.innerHTML = students.map(s => `
        <tr>
            <td class="fw-semibold text-indigo">#${s.studentId}</td>
            <td class="fw-medium">${escapeHtml(s.studentName)}</td>
            <td><span class="room-pill">${escapeHtml(s.roomNumber)}</span></td>
            <td>${escapeHtml(s.admissionDate)}</td>
            <td class="text-end text-emerald fw-semibold">${formatCurrency(s.feesPaid)}</td>
            <td class="text-end ${Number(s.pendingFees) > 0 ? 'text-rose fw-bold' : 'text-muted'}">${formatCurrency(s.pendingFees)}</td>
            <td class="text-center">
                <button class="btn btn-sm btn-outline-primary me-1" onclick="openEditModal(${s.studentId})" title="Edit Student">
                    <i class="bi bi-pencil-square"></i> Edit
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="promptDeleteStudent(${s.studentId}, '${escapeJsString(s.studentName)}')" title="Delete Student">
                    <i class="bi bi-trash3"></i> Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function renderDashboardRecentTable(students) {
    const tbody = document.getElementById("dashboardRecentTableBody");
    if (!tbody) return;

    if (!students || students.length === 0) {
        renderEmptyTable("dashboardRecentTableBody", 7, "No students enrolled yet. Click 'New Admission' to add your first student.");
        return;
    }

    const recent = [...students].slice(-8).reverse();
    tbody.innerHTML = recent.map(s => {
        const hasPending = Number(s.pendingFees) > 0;
        return `
            <tr>
                <td class="fw-semibold text-indigo">#${s.studentId}</td>
                <td class="fw-medium">${escapeHtml(s.studentName)}</td>
                <td><span class="room-pill">${escapeHtml(s.roomNumber)}</span></td>
                <td>${escapeHtml(s.admissionDate)}</td>
                <td class="text-end fw-semibold">${formatCurrency(s.feesPaid)}</td>
                <td class="text-end fw-semibold">${formatCurrency(s.pendingFees)}</td>
                <td>
                    ${hasPending
                        ? '<span class="status-badge-pending">Pending Due</span>'
                        : '<span class="status-badge-paid">Cleared</span>'}
                </td>
            </tr>
        `;
    }).join("");
}

function renderFeeLedgerTable(students) {
    const tbody = document.getElementById("feesTableBody");
    if (!tbody) return;

    if (!students || students.length === 0) {
        renderEmptyTable("feesTableBody", 6, "No matching fee records found.");
        return;
    }

    tbody.innerHTML = students.map(s => {
        const hasPending = Number(s.pendingFees) > 0;
        return `
            <tr>
                <td class="fw-semibold text-indigo">#${s.studentId}</td>
                <td class="fw-medium">${escapeHtml(s.studentName)}</td>
                <td><span class="room-pill">${escapeHtml(s.roomNumber)}</span></td>
                <td class="text-end text-emerald fw-semibold">${formatCurrency(s.feesPaid)}</td>
                <td class="text-end ${hasPending ? 'text-rose fw-bold' : 'text-muted'}">${formatCurrency(s.pendingFees)}</td>
                <td>
                    ${hasPending
                        ? '<span class="status-badge-pending">Pending</span>'
                        : '<span class="status-badge-paid">Paid in Full</span>'}
                </td>
            </tr>
        `;
    }).join("");
}

function renderReportRows(tbodyId, students, emptyMessage) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    if (!students || students.length === 0) {
        renderEmptyTable(tbodyId, 6, emptyMessage);
        return;
    }

    tbody.innerHTML = students.map(s => `
        <tr>
            <td class="fw-semibold text-indigo">#${s.studentId}</td>
            <td class="fw-medium">${escapeHtml(s.studentName)}</td>
            <td><span class="room-pill">${escapeHtml(s.roomNumber)}</span></td>
            <td>${escapeHtml(s.admissionDate)}</td>
            <td class="text-end text-emerald fw-semibold">${formatCurrency(s.feesPaid)}</td>
            <td class="text-end ${Number(s.pendingFees) > 0 ? 'text-rose fw-bold' : 'text-muted'}">${formatCurrency(s.pendingFees)}</td>
        </tr>
    `).join("");
}

function renderEmptyTable(tbodyId, colSpan, message) {
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;
    tbody.innerHTML = `
        <tr>
            <td colspan="${colSpan}" class="text-center py-5 text-muted">
                <i class="bi bi-inbox fs-4 d-block mb-2"></i>
                ${message}
            </td>
        </tr>
    `;
}

// -------------------------------------------------------------------
// 4. VALIDATION, FORMATTING & ERROR UTILITIES
// -------------------------------------------------------------------

function validateClientPayload(payload, formElement) {
    const roomRegex = /^[A-Za-z0-9]+(-[A-Za-z0-9]+)?$/;
    const decimalRegex = /^\d+(\.\d{1,2})?$/;
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const todayIso = getTodayIsoDate();

    let valid = true;
    let customMessage = "Please fix the highlighted validation errors before submitting.";

    if (!payload.studentName || payload.studentName.length > 100) {
        valid = false;
    }
    if (!payload.roomNumber || payload.roomNumber.length > 10 || !roomRegex.test(payload.roomNumber)) {
        valid = false;
        customMessage = "Room number cannot be negative and must be alphanumeric (e.g., 101 or A-204).";
    }
    if (!payload.admissionDate || !dateRegex.test(payload.admissionDate)) {
        valid = false;
        customMessage = "Admission date must have a valid 4-digit year (YYYY-MM-DD).";
    } else {
        const year = Number(payload.admissionDate.slice(0, 4));
        if (year < 1900 || year > 9999) {
            valid = false;
            customMessage = "Admission year must be a valid 4-digit year (1900 or later).";
        } else if (payload.admissionDate > todayIso) {
            valid = false;
            customMessage = "Admission date cannot be in the future.";
        }
    }
    if (isNaN(payload.feesPaid) || payload.feesPaid < 0 || !decimalRegex.test(String(payload.feesPaid))) {
        valid = false;
    }
    if (isNaN(payload.pendingFees) || payload.pendingFees < 0 || !decimalRegex.test(String(payload.pendingFees))) {
        valid = false;
    }

    if (!valid) {
        formElement.classList.add("was-validated");
        showAlert(customMessage, "warning");
    }
    return valid;
}

async function extractApiError(response) {
    try {
        const data = await response.json();
        if (data.errors && typeof data.errors === "object") {
            const details = Object.values(data.errors).join("; ");
            return new Error(`${data.message}: ${details}`);
        }
        return new Error(data.message || `HTTP Error ${response.status}`);
    } catch (_) {
        return new Error(`Request failed with status ${response.status}`);
    }
}

function showAlert(message, type = "info") {
    const container = document.getElementById("alertContainer");
    if (!container) return;

    const iconMap = {
        success: "bi-check-circle-fill",
        danger: "bi-exclamation-octagon-fill",
        warning: "bi-exclamation-triangle-fill",
        info: "bi-info-circle-fill"
    };

    const alertHtml = `
        <div class="alert alert-${type} alert-dismissible fade show shadow-sm d-flex align-items-center gap-2 mb-0" role="alert">
            <i class="bi ${iconMap[type] || iconMap.info}"></i>
            <div>${escapeHtml(message)}</div>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    container.innerHTML = alertHtml;

    setTimeout(() => {
        const activeAlert = container.querySelector(".alert");
        if (activeAlert) {
            const bsAlert = bootstrap.Alert.getOrCreateInstance(activeAlert);
            bsAlert.close();
        }
    }, 5000);
}

function setLoading(isLoading) {
    const loader = document.getElementById("globalLoader");
    if (loader) {
        loader.classList.toggle("d-none", !isLoading);
    }
}

function formatCurrency(amount) {
    const num = Number(amount || 0);
    return "\u20B9" + num.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function escapeJsString(value) {
    if (value === null || value === undefined) return "";
    return String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}