import React, { useEffect, useState } from 'react';
import { Star, MapPin, Clock, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

function readFavorites() {
  try {
    const raw = localStorage.getItem('favorites');
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function writeFavorites(list) {
  try {
    localStorage.setItem('favorites', JSON.stringify(list));
  } catch (e) {
    /* ignore */
  }
}

export default function FoodCard({ item }) {
  const [fav, setFav] = useState(false);

  useEffect(() => {
    const favs = readFavorites();
    setFav(favs.includes(item.id));
  }, [item.id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const favs = readFavorites();
    const exists = favs.includes(item.id);
    const next = exists ? favs.filter(id => id !== item.id) : [...favs, item.id];
    writeFavorites(next);
    setFav(!exists);
  };

  return (
    <Link to={`/item/${item.id}`} className="bg-white rounded-2xl overflow-hidden block relative" style={{ boxShadow: '0 4px 20px rgba(229,91,76,0.05)' }}>
      <div className="relative h-32 w-full">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
        <button
          onClick={toggleFavorite}
          className={`absolute top-2 right-2 p-1.5 rounded-full transition shadow ${fav ? 'bg-[#E55B4C] text-white' : 'bg-white/80 text-gray-400 hover:text-[#E55B4C]'}`}
          aria-pressed={fav}
          aria-label={fav ? `Remove ${item.title} from favorites` : `Add ${item.title} to favorites`}
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3.5">
        <h3 className="font-bold text-sm text-[#2D2D2D] mb-1.5 line-clamp-1">{item.title}</h3>
        <div className="flex items-center text-[11px] text-gray-400 gap-2 font-semibold">
          <div className="flex items-center gap-0.5">
            <Star className="w-3.5 h-3.5 text-[#FFB800] fill-[#FFB800]" />
            <span className="text-[#2D2D2D]">{item.rating}</span>
          </div>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-0.5">
            <MapPin className="w-3 h-3" />
            <span>{item.distance}</span>
          </div>
          <span className="text-gray-300">·</span>
          <div className="flex items-center gap-0.5">
            <Clock className="w-3 h-3" />
            <span>{item.time}</span>
          </div>
        </div>
        <div className="mt-2.5 font-extrabold text-base text-[#E55B4C]">
          ${item.price.toFixed(2)}
        </div>
      </div>
    </Link>
  );
}
