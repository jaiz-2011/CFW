import React from 'react';
import './Styles/Clients.css'
import lo1 from './logos/client1.png'
import lo2 from './logos/client2.png'
import lo3 from './logos/client3.png'
import lo4 from './logos/client4.png'
import lo5 from './logos/client5.png'
import lo6 from './logos/client6.png'
import lo7 from './logos/client7.png'
import lo8 from './logos/client8.png'
import lo9 from './logos/client9.png'
import lo10 from './logos/client10.png'
import lo11 from './logos/client11.png'
import lo12 from './logos/client12.png'
import lo13 from './logos/client13.png'
import lo14 from './logos/client14.png'
import lo15 from './logos/client15.png'


const Clients = () => {
  return (
    <section className="clients-section">
      <div className="Client-container">
        <h2 className="clients-title">70 + Brands Trust Us</h2>
        <div className="marquee-container">
          <div className="marquee-track">
            <div className="client-item"><img src={lo1}/></div>
            <div className="client-item"><img src={lo2}/></div>
            <div className="client-item"><img src={lo3}/></div>
            <div className="client-item"><img src={lo4}/></div>            <div className="client-item"><img/></div>
            <div className="client-item"><img src={lo5}/></div>
            <div className="client-item"><img src={lo6}/></div>
            <div className="client-item"><img src={lo7}/></div>
            <div className="client-item"><img src={lo8}/></div>
            <div className="client-item"><img src={lo9}/></div>
            <div className="client-item"><img src={lo10}/></div>
            <div className="client-item"><img src={lo11}/></div>            <div className="client-item"><img/></div>
            <div className="client-item"><img src={lo12}/></div>
            <div className="client-item"><img src={lo13}/></div>
            <div className="client-item"><img src={lo14}/></div>
            <div className="client-item"><img src={lo15}/></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;