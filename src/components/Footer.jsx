export default function Footer({items}) {
if (items.length === 0) return <footer className="stats">Daftar belanjaan kosong</footer>;

  const totalItems = items.length;
  const checkedItems = items.filter(item => item.checked).length;
  const percentage =Math.round((checkedItems / totalItems) * 100) || 0;

  return (
    <footer className="stats">
      Ada <b>{totalItems}</b> barang di daftar belanjaan, <b>{checkedItems}</b> barang sudah dibeli (<b>{percentage}%</b>)
    </footer>
  );
}