# web-dev-in-python-hw-2

## My Process

## Setup

### First, I created a file titled index.html.

To enter a default HTML5 boilerplate, I entered `!` into the first line of the file and selected the `!: Emmett Abbreviation` option in the dropdown that appeared:

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>

</body>
</html>
```

Next, I added the Bootstrap stylesheet link within the HTML head:

```
<!-- Bootstrap -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css"
rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB"
crossorigin="anonymous">
```

And I added the Bootstrap JavaScript link in the body tag (note: ensure script elements are the last element within the body regardless of what is added):

```
<!-- Bootstrap Script-->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
crossorigin="anonymous"></script>
```

### Second, I created a file titled style.css, and I referenced it in index.html.

I inserted the following code into the head of index.html (underneath the Bootstrap stylesheet link):

```
<link href="style.css">
```

### Lastly, I created a file titled script.js, and I referenced it in the index.html body.

I inserted the following code below the Bootstrap script reference:

```
<script src="script.js"></script>
```

### Below is my final rendition of my index.html setup.

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>U.S. Population Data</title>

    <link href="style.css">
</head>
<body>
    <h1>Hello world</h1>

    <!-- Bootstrap Script-->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
    crossorigin="anonymous"></script>
    <script src="script.js"></script>
</body>
</html>
```

## Calling the API

I wrote the following IIFE function in order to make an xhr request to the API endpoint listed on ICON. I chose xhr over fetch, as we used xhr for our to do list demo in class. The function automatically runs once it's defined (which is when the page is loaded).

```
const apiEndpoint =
  "https://api.datausa.io/tesseract/data.jsonrecords?cube=acs_yg_total_population_5&measures=Population&drilldowns=Year";

(function getData() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", apiEndpoint, true);

  xhr.send();

  xhr.onload = () => {
    if (xhr.status === 200) {
      const response = JSON.parse(xhr.response);
      console.log(response);
    }
  };
})();
```

To run my script and test that the response was correctly logged in the console (with an XHR status code of 200), I simply used the "Run and Debug" button on VSCode and selected Google Chrome as my web app debugger.

My data was, in fact, correctly logged:

![Data Correctly Logged in Console](read_me_screenshots/logged_data_in_console.png)

And the XHR status code was 200, as expected:

![XHR Status Code 200 in Network on Chrome DevTools](read_me_screenshots/xhr_request_status_200.png)

## Rendering API data in the HTML

I added a div that would represent where the table would go in the HTML:

```
<div class="data-table"></div>
```

Then, I defined the table container in script.js:

```
const tableContainer = document.querySelector(".data-table");
```

I started with only rendering the table body (which consisted of the data for year and population). This allowed me to acknowledge that I was passing the data correctly into my HTML. I wrote a function which would take in the XHR response as a parameter and render the table body accordingly. Instead of using `.innerHTML`, I created and appended child elements to parent elements in order to create the table body:

```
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
```

I called renderTable in xhr.onload within the IIFE function:

```
xhr.onload = () => {
if (xhr.status === 200) {
    const response = JSON.parse(xhr.response);
    console.log(response);
    renderTable(response);
}
};
```

This produced the following result:

![Rendered Table Body](read_me_screenshots/rendered_table_body.png)
