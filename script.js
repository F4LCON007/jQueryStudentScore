$(document).ready(function () {
  function getGrade(total) {
    if (total >= 80) return "A";
    if (total >= 70) return "B";
    if (total >= 60) return "C";
    if (total >= 50) return "D";
    return "F";
  }

  function renderTable() {
    $("#table-body").html("");

    for (let i = 0; i < students.length; i++) {
      let total = students[i].midterm + students[i].final;
      let grade = getGrade(total);

      let row = `
            <tr data-index="${i}">
                <td>${students[i].id}</td>
                <td>${students[i].name}</td>
                <td class="editable" data-field="midterm">${students[i].midterm}</td>
                <td class="editable" data-field="final">${students[i].final}</td>
                <td>${total}</td>
                <td>${grade}</td>
            </tr>
            `;

      $("#table-body").append(row);
    }
  }

  renderTable();

  // Click to edit
  $(document).on("click", ".editable", function () {
    if ($(this).find("input").length > 0) return;

    let cell = $(this);
    let value = cell.text();

    let input = $("<input type='number' min='0' max='50'>");
    input.val(value);

    cell.html(input);

    input.focus();
    input.select();

    // Enter = Save
    input.on("keydown", function (e) {
      if (e.key === "Enter") {
        let newValue = Number($(this).val());

        if (newValue >= 0 && newValue <= 50) {
          let row = cell.closest("tr");
          let index = row.data("index");
          let field = cell.data("field");

          students[index][field] = newValue;
        }

        renderTable();
      }

      // Escape = Cancel
      if (e.key === "Escape") {
        renderTable();
      }
    });

    input.on("blur", function () {
      let newValue = Number($(this).val());

      if (newValue >= 0 && newValue <= 50) {
        let row = cell.closest("tr");
        let index = row.data("index");
        let field = cell.data("field");

        students[index][field] = newValue;
      }

      renderTable();
    });
  });
});
