export default function Item({item, onDeleteItem, onToggleItem}) {
  return (
    
            <li key={item.id}>
              <input type="checkbox" checked={item.checked} onChange={()=>onToggleItem(item.id)}/>
              <span style={item.checked ? {textDecoration: 'line-through'} : {}}>
                {item.quantity} {item.name} 
              </span>
              <button className="btn-delete" title="Hapus barang" onClick={()=> onDeleteItem(item.id)}>&#128465;</button>
             </li>
  );
}