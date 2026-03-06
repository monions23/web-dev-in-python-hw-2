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
  // Variables for main table elements: table (parent) and thead/tbody
  const table = document.createElement("table");
  const tableHead = document.createElement("thead");
  const tableBody = document.createElement("tbody");

  // Add row title
  const titleRow = document.createElement("tr");
  const title = document.createElement("th");
  title.setAttribute("colspan", 2);
  title.textContent = "U.S. Population By Year";

  // Add row and two cells within table head
  // Corresponds with headerContent, which is an array with two columns
  const headerContent = tableData.columns;
  const headerRow = document.createElement("tr");
  const yearHeader = document.createElement("th");
  const populationHeader = document.createElement("th");

  // Specify the text content for the two header cells
  yearHeader.textContent = headerContent[0];
  populationHeader.textContent = headerContent[1];

  // Append all child elements to specified parent within table head
  table.appendChild(tableHead);
  tableHead.appendChild(titleRow);
  titleRow.appendChild(title);
  tableHead.appendChild(headerRow);
  headerRow.appendChild(yearHeader);
  headerRow.appendChild(populationHeader);

  // Add rows within table body
  // Corresponds with bodyContent, which has more of a JSON-like structure than headerContent
  const bodyContent = tableData.data;

  // Have to iterate through each element in bodyContent (each element is one data point)
  bodyContent
    .sort((a, b) => a.Year - b.Year)
    .forEach((bodyElement) => {
      // Add row and two cells within data point
      const tableRow = document.createElement("tr");
      const yearCell = document.createElement("td");
      const populationCell = document.createElement("td");

      // Specify the content within the row
      yearCell.textContent = bodyElement.Year;
      populationCell.textContent =
        bodyElement.Population.toLocaleString("en-US");

      // Append all child elements to specified parent within table body
      table.appendChild(tableBody);
      tableBody.appendChild(tableRow);
      tableRow.appendChild(yearCell);
      tableRow.appendChild(populationCell);
    });

  // Append the finalized table to the HTML
  tableContainer.appendChild(table);
}
