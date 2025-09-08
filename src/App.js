import React, { useState } from 'react';

const initialData = [
  { date: "2022-09-01", views: 100, article: "Article 1" },
  { date: "2023-09-01", views: 100, article: "Article 1" },
  { date: "2023-09-02", views: 150, article: "Article 2" },
  { date: "2023-09-02", views: 120, article: "Article 3" },
  { date: "2020-09-03", views: 200, article: "Article 4" }
];

function App() {
  const [tableData, setTableData] = useState(initialData);

  const sortByDate = () => {
    const sorted = [...tableData].sort((a, b) => {
      if (a.date === b.date) {
        return b.views - a.views; // Descending views for same date
      }
      return b.date.localeCompare(a.date); // Descending date
    });
    setTableData(sorted);
  };

  const sortByViews = () => {
    const sorted = [...tableData].sort((a, b) => {
      if (a.views === b.views) {
        return b.date.localeCompare(a.date); // Descending date for same views
      }
      return b.views - a.views; // Descending views
    });
    setTableData(sorted);
  };

  return (
    <div>
      <h1>Date and Views Table</h1>
      <div>
        <button onClick={sortByDate}>Sort by Date</button>
        <button onClick={sortByViews}>Sort by Views</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((row, idx) => (
            <tr key={idx}>
              <td>{row.date}</td>
              <td>{row.views}</td>
              <td>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
