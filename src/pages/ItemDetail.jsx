import { useParams } from "react-router-dom";
import mockItems from "../data";

function ItemDetail() {
  const { id } = useParams();
  const item = mockItems.find(i => i.id === parseInt(id));

  if (!item) {
    return <h2>Item not found</h2>;
  }

  const handleCheckAuthenticity = () => {
    alert("Authenticity check feature coming soon!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{item.title}</h1>
      <img src={item.image} alt={item.title} style={{ width: "300px" }} />
      <p>{item.description}</p>
      <strong>Price: ₹ {item.price}</strong>
      <br /><br />
      <button 
        onClick={handleCheckAuthenticity}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
        Check Authenticity
      </button>
    </div>
  );
}

export default ItemDetail;
