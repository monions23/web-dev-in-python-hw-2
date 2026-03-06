const apiEndpoint =
  "https://api.datausa.io/tesseract/data.jsonrecords?cube=acs_yg_total_population_5&measures=Population&drilldowns=Year";
const tableContainer = document.querySelector(".data-table");

(function getData() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", apiEndpoint, true);

  xhr.send();

  xhr.onload = () => {
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.response);
      console.log(response);
      renderTable(response);
    }
  };
})();

function renderTable(tableData) {
  const table = document.createElement("table");
  const tableBody = document.createElement("tbody");

  const bodyContent = tableData.data;
  bodyContent.forEach((dataElement) => {
    const tableRow = document.createElement("tr");
    const yearCell = document.createElement("td");
    const populationCell = document.createElement("td");

    console.log(dataElement);
    yearCell.textContent = dataElement.Year;
    populationCell.textContent = dataElement.Population;

    table.appendChild(tableBody);
    tableBody.appendChild(tableRow);
    tableRow.appendChild(yearCell);
    tableRow.appendChild(populationCell);
    tableContainer.appendChild(table);
  });
}
