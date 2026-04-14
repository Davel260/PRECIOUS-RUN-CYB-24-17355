import "./Menu.css";

function Menu() {
  const items = [
    { name: "Jollof Rice", price: "₦1500" },
    { name: "Grilled Chicken", price: "₦2500" },
    { name: "Pasta Alfredo", price: "₦2000" },
  ];

  return (
    <section id="menu" className="menu">
      <h2>Our Menu</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span>{item.name}</span> <span>{item.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Menu;