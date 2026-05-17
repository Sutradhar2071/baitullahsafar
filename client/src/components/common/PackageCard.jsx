import { Link } from 'react-router-dom';
import { FiClock, FiArrowRight } from 'react-icons/fi';

const PackageCard = ({ item, baseUrl }) => {
  const price = Number(item.price).toLocaleString('en-BD');

  return (
    <div className="card">
      <img
        src={item.image || 'https://placehold.co/400x220/1a5276/ffffff?text=BaitullahSafar'}
        alt={item.title}
        className="card-img"
        loading="lazy"
      />
      <div className="card-body">
        {item.category && (
          <span className="card-tag">{item.category.toUpperCase()}</span>
        )}
        <h3 className="card-title">{item.title}</h3>
        {item.duration && (
          <div className="card-meta">
            <FiClock size={14} />
            {item.duration}
          </div>
        )}
        {item.route && (
          <div className="card-meta">✈ {item.route} — {item.airline}</div>
        )}
        {item.processingTime && (
          <div className="card-meta">⏱ Processing: {item.processingTime}</div>
        )}
        <p className="card-price">
          BDT {price} <span>/ Per Person</span>
        </p>
        <Link to={`${baseUrl}/${item.slug}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          View Details <FiArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
};

export default PackageCard;
