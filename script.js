/**
 * Student Enrollment Form — script.js
 * Database : SCHOOL-DB
 * Table    : STUDENT-TABLE
 * Primary  : Roll-No
 *
 * Uses Login2Xplore JsonPowerDB (jpdb-commons.js)
 */

/* ========== JPDB Configuration ========== */
const JPDB_BASE_URL   = "http://api.login2explore.com:5577";
const JPDB_TOKEN      = "90932507|-31949236182157755|90960116"; // Replace with your token
const DB_NAME         = "SCHOOL-DB";
const REL_NAME        = "STUDENT-TABLE";
const PK_FIELD        = "Roll-No";

/* ========== Cached DOM refs ========== */
const $rollNo         = $("#rollNo");
const $fullName       = $("#fullName");
const $className      = $("#className");
const $birthDate      = $("#birthDate");
const $address        = $("#address");
const $enrollmentDate = $("#enrollmentDate");
const $saveBtn        = $("#saveBtn");
const $updateBtn      = $("#updateBtn");
const $resetBtn       = $("#resetBtn");
const $statusMsg      = $("#statusMsg");

/* ========== Utility helpers ========== */

function showStatus(msg, type = "info") {
  $statusMsg
    .removeClass("hidden success error info")
    .addClass(type)
    .html(msg);

  // Auto-hide after 4 seconds for success messages
  if (type === "success") {
    setTimeout(() => $statusMsg.addClass("hidden"), 4000);
  }
}

function hideStatus() {
  $statusMsg.addClass("hidden").text("");
}

/** Enable / disable a jQuery-wrapped input */
function setEnabled($el, state) {
  $el.prop("disabled", !state);
}

/** Reset the form to its initial state */
function resetForm() {
  // Clear values
  $rollNo.val("");
  $fullName.val("");
  $className.val("");
  $birthDate.val("");
  $address.val("");
  $enrollmentDate.val("");

  // Disable everything except Roll No
  setEnabled($rollNo, true);
  setEnabled($fullName, false);
  setEnabled($className, false);
  setEnabled($birthDate, false);
  setEnabled($address, false);
  setEnabled($enrollmentDate, false);

  // Disable all buttons
  $saveBtn.prop("disabled", true);
  $updateBtn.prop("disabled", true);
  $resetBtn.prop("disabled", true);

  hideStatus();
  $rollNo.focus();
}

/** Validate all fields; returns false and shows alert if any is empty */
function validateFields() {
  const fields = [
    { val: $rollNo.val().trim(),         name: "Roll No" },
    { val: $fullName.val().trim(),       name: "Full Name" },
    { val: $className.val().trim(),      name: "Class" },
    { val: $birthDate.val().trim(),      name: "Birth Date" },
    { val: $address.val().trim(),        name: "Address" },
    { val: $enrollmentDate.val().trim(), name: "Enrollment Date" },
  ];

  for (const f of fields) {
    if (!f.val) {
      showStatus(`⚠️ "${f.name}" is required. Please fill in all fields.`, "error");
      return false;
    }
  }
  return true;
}

/** Build the data object from form values */
function getFormData() {
  return {
    [PK_FIELD]:        $rollNo.val().trim(),
    "Full-Name":       $fullName.val().trim(),
    "Class":           $className.val().trim(),
    "Birth-Date":      $birthDate.val().trim(),
    "Address":         $address.val().trim(),
    "Enrollment-Date": $enrollmentDate.val().trim(),
  };
}

/** Populate form fields from a JPDB record object */
function populateForm(record) {
  $fullName.val(record["Full-Name"]       || "");
  $className.val(record["Class"]          || "");
  $birthDate.val(record["Birth-Date"]     || "");
  $address.val(record["Address"]          || "");
  $enrollmentDate.val(record["Enrollment-Date"] || "");
}

/* ========== JPDB Wrappers ========== */

/** GET record by primary key */
function getStudent(rollNo) {
  const req = createGETRequest(
    JPDB_TOKEN,
    DB_NAME,
    REL_NAME,
    JSON.stringify({ [PK_FIELD]: rollNo })
  );
  return jQuery.ajax({
    url:         `${JPDB_BASE_URL}/api/irl`,
    type:        "POST",
    contentType: "application/json",
    data:        JSON.stringify(req),
    dataType:    "json"
  });
}

/** PUT (insert) a new record */
function insertStudent(data) {
  const req = createPUTRequest(
    JPDB_TOKEN,
    JSON.stringify(data),
    DB_NAME,
    REL_NAME
  );
  return jQuery.ajax({
    url:         `${JPDB_BASE_URL}/api/iml`,
    type:        "POST",
    contentType: "application/json",
    data:        JSON.stringify(req),
    dataType:    "json"
  });
}

/** UPDATE an existing record (uses stored recNo from last GET) */
function updateStudent(recNo, data) {
  const req = createUPDATERecordRequest(
    JPDB_TOKEN,
    JSON.stringify(data),
    DB_NAME,
    REL_NAME,
    String(recNo)
  );
  return jQuery.ajax({
    url:         `${JPDB_BASE_URL}/api/iml`,
    type:        "POST",
    contentType: "application/json",
    data:        JSON.stringify(req),
    dataType:    "json"
  });
}

/* ========== State ========== */
let currentRecNo = null; // Holds the JsonPowerDB record number for updates

/* ========== Event Handlers ========== */

/**
 * Roll No blur handler
 * — If empty, do nothing
 * — If Roll No exists  → populate, switch to update mode
 * — If Roll No missing → switch to insert mode
 */
$rollNo.on("blur", function () {
  const rollNo = $(this).val().trim();
  if (!rollNo) return;

  showStatus("🔍 Checking Roll No...", "info");

  getStudent(rollNo)
    .done(function (response) {
      // JPDB returns status 200 for found, 400/404 for not found
      if (response.status === 200) {
        // Record exists — populate and enter Update mode
        const record = response.data.record;
        currentRecNo = response.data.rec_no;

        populateForm(record);

        // Disable Roll No, disable Save, enable Update + Reset
        setEnabled($rollNo, false);
        setEnabled($fullName, true);
        setEnabled($className, true);
        setEnabled($birthDate, true);
        setEnabled($address, true);
        setEnabled($enrollmentDate, true);

        $saveBtn.prop("disabled", true);
        $updateBtn.prop("disabled", false);
        $resetBtn.prop("disabled", false);

        showStatus("✅ Record found. You can edit and update.", "success");
        $fullName.focus();

      } else {
        // Record does NOT exist — enter Insert mode
        enterInsertMode();
      }
    })
    .fail(function (xhr) {
      // JPDB returns HTTP 400 (Bad Request) when record not found
      if (xhr.status === 400) {
        enterInsertMode();
      } else {
        showStatus(`❌ Error connecting to JsonPowerDB (HTTP ${xhr.status}). Check token and network.`, "error");
      }
    });
});

function enterInsertMode() {
  currentRecNo = null;

  setEnabled($fullName, true);
  setEnabled($className, true);
  setEnabled($birthDate, true);
  setEnabled($address, true);
  setEnabled($enrollmentDate, true);

  $saveBtn.prop("disabled", false);
  $updateBtn.prop("disabled", true);
  $resetBtn.prop("disabled", false);

  hideStatus();
  $fullName.focus();
}

/** Save Button — Insert new record */
$saveBtn.on("click", function () {
  if (!validateFields()) return;

  const data = getFormData();
  showStatus("💾 Saving record...", "info");

  insertStudent(data)
    .done(function (response) {
      if (response.status === 200 || response.status === 201) {
        showStatus("✅ Student record saved successfully!", "success");
        setTimeout(resetForm, 1500);
      } else {
        showStatus(`❌ Save failed: ${response.message || "Unknown error"}`, "error");
      }
    })
    .fail(function (xhr) {
      showStatus(`❌ Network error (HTTP ${xhr.status}). Could not save record.`, "error");
    });
});

/** Update Button — Update existing record */
$updateBtn.on("click", function () {
  if (!validateFields()) return;
  if (currentRecNo === null) {
    showStatus("❌ No record number found. Please reload and try again.", "error");
    return;
  }

  const data = getFormData();
  showStatus("✏️ Updating record...", "info");

  updateStudent(currentRecNo, data)
    .done(function (response) {
      if (response.status === 200) {
        showStatus("✅ Student record updated successfully!", "success");
        setTimeout(resetForm, 1500);
      } else {
        showStatus(`❌ Update failed: ${response.message || "Unknown error"}`, "error");
      }
    })
    .fail(function (xhr) {
      showStatus(`❌ Network error (HTTP ${xhr.status}). Could not update record.`, "error");
    });
});

/** Reset Button */
$resetBtn.on("click", resetForm);

/* ========== Allow pressing Enter on Roll No field ========== */
$rollNo.on("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    $(this).blur(); // Trigger blur to check JPDB
  }
});

/* ========== Init ========== */
$(document).ready(function () {
  resetForm();
});
