import productData from "./data/full-products";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import CardList from "./components/CardList";
import SingleView from "./components/SingleView";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        {/* List view */}
        <Route path="/" element={<CardList data={productData} />} />

        {/* Single product view */}
        <Route path="/product/:id" element={<SingleView data={productData} />} />
      </Routes>
    </div>
  );
}

export default App;
