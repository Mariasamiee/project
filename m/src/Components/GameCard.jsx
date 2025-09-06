import React from 'react';
function GameCard({ image, title, price,icon}) {
  return (
    <div className="game-card">
      <img src={image} alt={title} className="game-image" />
      <div className="game-info">
        <h3 className="game-title">{title}</h3>
        <p className="game-price">قیمت {price} تومان</p>
        <br className='game-br' />
        <p className="game-sold">۲۵۷ نفر خرید کرده‌اند</p>
        <p className='gamecardicon'>{icon}</p>
        <button className="buy-button">خرید</button>
      </div>
    </div>
  )
}
export default GameCard