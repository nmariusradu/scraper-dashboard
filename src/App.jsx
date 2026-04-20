import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchParts() {
    setLoading(true);
    const response = await fetch("http://127.0.0.1:8000/scrape-parts");
    const data = await response.json();
    console.log(data);
    setItems(data.items);
    setLoading(false);
  }

  const chartData = items
    .map((item) => ({
      name: item.title.substring(0, 20) + "...",
      price: parseFloat(item.price.replace(/[^0-9.]/g, "")) || 0,
    }))
    .filter((item) => item.price > 0);

  return (
    <div>
      <h1>Car Parts Price Tracker</h1>
      <button onClick={fetchParts}>
        {loading ? "Loading..." : "Fetch Latest Prices"}
      </button>

      {items.length > 0 && (
        <>
          <h2>Price Chart</h2>
          <BarChart width={700} height={400} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="price" fill="#2E75B6" />
          </BarChart>

          <h2>Listings</h2>
          {items.map((item, index) => (
            <div key={index}>
              <strong>{item.title}</strong> — {item.price}
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default App;

