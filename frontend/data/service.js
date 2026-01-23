import {
  FaBeer, FaCocktail, FaHiking, FaShuttleVan
} from 'react-icons/fa';

const services = [
  {
    icon: <FaCocktail />,
    title: 'free cocktails',
    info: 'Enjoy complimentary handcrafted cocktails served daily by our professional bartenders. Relax by the pool or at the beach with refreshing drinks included in your stay.'
  },
  {
    icon: <FaHiking />,
    title: 'endless hiking',
    info: "Discover scenic hiking trails surrounded by breathtaking nature. Whether you're a beginner or an experienced hiker, endless outdoor adventures await you."
  },
  {
    icon: <FaShuttleVan />,
    title: 'free shuttle',
    info: 'Take advantage of our free shuttle service providing easy access to nearby attractions, beaches, and city centers for a comfortable and stress-free stay.'
  },
  {
    icon: <FaBeer />,
    title: 'storages beer',
    info: 'Enjoy a wide selection of ice-cold beers available throughout the day. Perfectly stored and always ready to refresh you after a long day.'
  }
];

export default services;
