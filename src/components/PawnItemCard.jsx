import { Link } from "react-router-dom";

function PawnItemCard({ item }) {
  return (
    <Link to={`/item/${item.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        borderRadius: "8px",
        width: "250px"
      }}>
        <img src={item.image} alt={item.title} style={{ width: "100%" }} />
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <strong>₹ {item.price}</strong>
      </div>
    </Link>
  );
}

export default PawnItemCard;
