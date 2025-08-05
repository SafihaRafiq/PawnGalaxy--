import React from 'react';

function Home() {
  const items = [
    {
      name: 'Victorian Pocket Watch',
      desc: 'Silver, 19th century, beautifully engraved.',
      img: 'https://upload.wikimedia.org/wikipedia/commons/2/2b/Pocket_watch.jpg',
    },
    {
      name: 'Ancient Greek Vase',
      desc: 'Red-figure pottery from 5th century BC.',
      img: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Amphora_Louvre_CA1339.jpg',
    },
    {
      name: 'Mughal Dagger',
      desc: 'Gold-inlaid hilt with rubies, 17th century.',
      img: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Khanjar_India_17th_century.jpg',
    },
  ];

  return (
    <div>
      <div className="text-center">
        <h1 className="display-4">Welcome to Pawn Galaxy</h1>
        <p className="lead">Buy, Sell, and Bid on timeless antiques!</p>
      </div>

      <div className="container text-center py-4">
        <h1 className="mb-4" style={{ color: '#3b2f2f' }}>Discover Rare Antiques</h1>
        <div className="row">
          {items.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow-sm">
                <img src={item.img} className="card-img-top" alt={item.name} style={{ height: '250px', objectFit: 'cover' }} />
                <div className="card-body">
                  <h5 className="card-title" style={{ color: '#3b2f2f' }}>{item.name}</h5>
                  <p className="card-text">{item.desc}</p>
                  <button className="btn btn-primary">View & Bid</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
