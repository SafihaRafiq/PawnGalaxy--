import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Auction({ token }) {
  const [items, setItems] = useState([]);
  const [bids, setBids] = useState({});
  const [bidInputs, setBidInputs] = useState({});
  const [error, setError] = useState('');

  useEffect(() => {
    if (token) {
      fetchItems();
    } else {
      setError('You must be logged in to view auctions.');
    }
  }, [token]);

  const fetchItems = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/items', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setItems(res.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to fetch auction items.');
    }
  };

  const fetchBids = async (itemId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/bids/${itemId}`);
      setBids((prev) => ({ ...prev, [itemId]: res.data }));
    } catch (err) {
      alert('Failed to fetch bids.');
    }
  };

  const handleBid = async (itemId) => {
    const amount = bidInputs[itemId];
    try {
      await axios.post(
        'http://localhost:5000/api/bids',
        { itemId, bidAmount: amount },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert('Bid placed successfully!');
      fetchBids(itemId);
    } catch (err) {
      alert('Failed to place bid.');
    }
  };

  return (
    <div className="container">
      <h2>Live Auctions</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && (
        <div className="row">
          {items.map((item) => (
            <div className="col-md-4 mb-4" key={item._id}>
              <div className="card">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="card-img-top"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.name}</h5>
                  <p>{item.desc}</p>

                  <input
                    type="number"
                    placeholder="Enter your bid"
                    className="form-control mb-2"
                    value={bidInputs[item._id] || ''}
                    onChange={(e) =>
                      setBidInputs({ ...bidInputs, [item._id]: e.target.value })
                    }
                  />
                  <button
                    className="btn btn-success w-100"
                    onClick={() => handleBid(item._id)}
                  >
                    Place Bid
                  </button>

                  <button
                    className="btn btn-link mt-2"
                    onClick={() => fetchBids(item._id)}
                  >
                    Show Top Bids
                  </button>

                  {bids[item._id] && (
                    <ul className="list-group mt-2">
                      {bids[item._id].map((bid, i) => (
                        <li
                          key={i}
                          className="list-group-item d-flex justify-content-between"
                        >
                          {bid.userEmail}: ₹{bid.bidAmount}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Auction;
