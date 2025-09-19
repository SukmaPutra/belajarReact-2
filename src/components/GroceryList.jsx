import { useState } from "react";
import Item from "./Item";

export default function GroceryList({ items, onDeleteItem, onToggleItem, onClearItems }) {
  const[sortBy, setSortBy] = useState("input");

  let sortedItems = [...items];

  switch (sortBy) {
    case "name":
      sortedItems.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "checked":
      sortedItems.sort((a, b) => a.checked - b.checked);
      break;
    default:
      sortedItems = items;
  }
  
  return (
    <>
      <div className="list">
        <ul>
          {sortedItems.map(item => (
            <Item item={item} key={item.id} onDeleteItem={onDeleteItem} onToggleItem={onToggleItem}/>
          ))}
        </ul>
      </div>

      <div className="actions" >
        <select value={sortBy} onChange={(e)=> setSortBy(e.target.value)}>
          <option value="input">Urutkan berdasarkan urutan input</option>
          <option value="name">Urutkan berdasarkan nama barang</option>
          <option value="checked">Urutkan berdasarkan ceklis</option>
        </select>
        <button className="btn-clear" onClick={onClearItems}>🧹 Bersihkan Daftar</button>
      </div>
    </>
  );
}