// src/components/CardList.jsx

import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data = [] }) => {
  const limit = 10;

  const [offset, setOffset] = useState(0);
  const [products, setProducts] = useState([]);
  const [tagQuery, setTagQuery] = useState("");

  const filteredData = tagQuery
    ? data.filter((product) =>
        Array.isArray(product.tags) &&
        product.tags.some((tag) =>
          tag.toLowerCase().includes(tagQuery.toLowerCase())
        )
      )
    : data;

  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [filteredData, offset, limit]);

  const handlePrevious = () => {
    if (offset === 0) return;
    setOffset(offset - limit);
  };

  const handleNext = () => {
    if (offset + limit >= filteredData.length) return;
    setOffset(offset + limit);
  };

  return (
    <div className="cf pa2">
      <Search
        value={tagQuery}
        onChange={(value) => {
          setTagQuery(value);
          setOffset(0);
        }}
      />

      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        <Button text="Previous" handleClick={handlePrevious} />
        <Button text="Next" handleClick={handleNext} />
      </div>
    </div>
  );
};

export default CardList;