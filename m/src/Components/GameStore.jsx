import React from 'react';
import GameCard from './GameCard';
import CategoryFilter from './CategoryFilter';
import Icon from '../icon/icon';

const games = [
  { image: 'image/1.4.png', title: 'بازی Call Of Duty برای کنسول پلی‌استیشن ۵', price: '2/300',icon: <Icon name={"gamecardicon"}/> },
  { image: 'image/1.2.png', title: 'بازی Diablo 4 برای کنسول پلی‌استیشن ۵', price: '3/600',icon: <Icon name={"gamecardicon"}/> },
  { image: 'image/1.3.png', title: 'بازی Fortnite برای کنسول پلی‌استیشن ۵', price: '3/450',icon: <Icon name={"gamecardicon"}/> },
  { image: 'image/1.1.png', title: 'بازی FIFA 23 برای کنسول پلی‌استیشن ۵', price: '4/500' ,icon: <Icon name={"gamecardicon"}/>},
]

function GameStore() {
  return (
    <div className="game-store">
      <CategoryFilter />
      <h2 className="store-title">جدیدترین بازی‌های فروشگاه</h2>
      <div className="games-container">
        {games.map((game, index) => (
          <GameCard key={index} {...game} />
        ))}
      </div>
    </div>
  )
}
export default GameStore