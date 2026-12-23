// Enrollment inquiry form (item 6). External file, so it complies with the CSP (script-src 'self').
//
// RECIPIENT: the one place that decides where inquiries are sent (school administrator via Jacob, Dec 23).
// To change the address later (it will move to a more professional one, or to FormSubmit's random-string
// alias), change this one constant, and also the no-JavaScript fallback action on the <form> in
// index.html. A test checks that the two match. See CONTENT-CHECKLIST.md, "Inquiry form recipient".
(function () {
  var INQUIRY_RECIPIENT = "pleasedontbeshy@gmail.com"; // School administrator's address

  var form = document.getElementById("inquiry-form");
  if (!form) return;

  var children = document.getElementById("inquiry-children");
  var addBtn = document.getElementById("child-add");
  var live = document.getElementById("child-live");
  var status = document.getElementById("inquiry-status");
  var thanks = document.getElementById("inquiry-thanks");
  var soon = document.getElementById("inquiry-soon");
  var submit = form.querySelector(".inquiry-submit");

  var active = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(INQUIRY_RECIPIENT);
  form.setAttribute("data-recipient", active ? INQUIRY_RECIPIENT : "");
  if (active) {
    form.setAttribute("action", "https://formsubmit.co/" + encodeURIComponent(INQUIRY_RECIPIENT));
    submit.disabled = false;
    if (soon) soon.hidden = true;
    form.removeAttribute("aria-describedby");
  } else {
    // Safety net only: if the constant is ever cleared, nothing can be sent.
    form.removeAttribute("action");
    submit.disabled = true;
  }

  // Child rows: renumber legends, labels, ids and field names after any add or remove.
  function rows() { return Array.prototype.slice.call(children.querySelectorAll(".child-row")); }
  function renumber() {
    var list = rows();
    list.forEach(function (row, i) {
      var n = i + 1;
      row.setAttribute("data-child", n);
      row.querySelector("legend").textContent = "Child " + n;
      [["first", "first name"], ["gender", "gender"], ["age", "age"], ["grade", "grade"]].forEach(function (pair) {
        var field = row.querySelector("[data-field=" + pair[0] + "]");
        var oldId = field.id;
        var newId = "inq-child-" + n + "-" + pair[0];
        field.id = newId;
        field.name = "Child " + n + " " + pair[1];
        row.querySelector("label[for='" + oldId + "']").setAttribute("for", newId);
        var err = row.querySelector("#" + field.getAttribute("aria-describedby"));
        if (err) { err.id = newId + "-error"; field.setAttribute("aria-describedby", err.id); }
      });
      var remove = row.querySelector(".child-remove");
      remove.textContent = "Remove child " + n;
      remove.hidden = list.length < 2;
    });
  }
  rows().forEach(function (row) {
    row.querySelectorAll("input, select").forEach(function (f) {
      f.setAttribute("data-field", f.id.replace(/^inq-child-\d+-/, ""));
    });
  });
  addBtn.hidden = false;
  addBtn.addEventListener("click", function () {
    var list = rows();
    var copy = list[list.length - 1].cloneNode(true);
    copy.querySelectorAll("input").forEach(function (f) { f.value = ""; });
    copy.querySelectorAll("select").forEach(function (f) { f.selectedIndex = 0; });
    copy.querySelectorAll(".field-error").forEach(function (e) { e.textContent = ""; });
    copy.querySelectorAll("[aria-invalid]").forEach(function (f) { f.removeAttribute("aria-invalid"); });
    children.appendChild(copy);
    renumber();
    var n = rows().length;
    live.textContent = "Child " + n + " added.";
    copy.querySelector("input").focus();
  });
  children.addEventListener("click", function (e) {
    var btn = e.target.closest(".child-remove");
    if (!btn) return;
    var list = rows();
    if (list.length < 2) return;
    var row = btn.closest(".child-row");
    var index = list.indexOf(row);
    row.parentNode.removeChild(row);
    renumber();
    var remaining = rows();
    live.textContent = "Child " + (index + 1) + " removed.";
    var next = remaining[Math.min(index, remaining.length - 1)];
    next.querySelector("input").focus();
  });

  // Inline validation messages.
  function errorFor(field) { return document.getElementById(field.getAttribute("aria-describedby")); }
  function message(field) {
    if (field.validity.valid) return "";
    if (field.validity.valueMissing) {
      if (field.type === "radio") return "Choose how you prefer to be contacted.";
      return field.tagName === "SELECT" ? "Choose an option." : "Fill in this field.";
    }
    if (field.validity.typeMismatch && field.type === "email") return "Enter an email address, like name@example.com.";
    if (field.validity.rangeUnderflow || field.validity.rangeOverflow || field.validity.stepMismatch || field.validity.badInput) return "Enter the age as a number.";
    return "Check this field.";
  }
  function showError(field) {
    var group = field.type === "radio" ? field.closest("fieldset") : null;
    var err = group ? document.getElementById(group.getAttribute("aria-describedby")) : errorFor(field);
    var text = message(field);
    if (err) err.textContent = text;
    if (field.type === "radio") {
      form.querySelectorAll("input[type=radio][name='" + field.name + "']").forEach(function (r) {
        if (text) r.setAttribute("aria-invalid", "true"); else r.removeAttribute("aria-invalid");
      });
    } else if (text) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
    return !text;
  }
  // Clear a shown error as soon as the field is corrected.
  form.addEventListener("input", function (e) {
    if (e.target.matches("input, select, textarea") && e.target.getAttribute("aria-invalid") === "true") showError(e.target);
  });
  form.addEventListener("change", function (e) {
    if (e.target.matches("select") || e.target.type === "radio") showError(e.target);
  });
  form.addEventListener("focusout", function (e) {
    if (e.target.matches("input, select, textarea") && e.target.name !== "_honey") showError(e.target);
  });
  function validate() {
    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(function (f) { return f.name !== "_honey" && f.type !== "hidden"; });
    var firstBad = null;
    var seenRadio = false;
    fields.forEach(function (f) {
      if (f.type === "radio") { if (seenRadio) return; seenRadio = true; }
      if (!showError(f) && !firstBad) firstBad = f;
    });
    return firstBad;
  }

  form.addEventListener("submit", function (e) {
    if (!active) { e.preventDefault(); return; }
    var bad = validate();
    if (bad) { e.preventDefault(); bad.focus(); return; }
    if (!window.fetch || !window.FormData) return; // no fetch: plain POST to FormSubmit
    e.preventDefault();
    submit.disabled = true;
    status.textContent = "Sending…";
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch("https://formsubmit.co/ajax/" + encodeURIComponent(INQUIRY_RECIPIENT), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function () {
      form.hidden = true;
      status.textContent = "";
      thanks.hidden = false;
      thanks.focus();
    }).catch(function () {
      submit.disabled = false;
      status.textContent = "Sorry, your inquiry could not be sent. Please call (316) 348-0260 or email tbcwichita@gmail.com.";
    });
  });
})();
