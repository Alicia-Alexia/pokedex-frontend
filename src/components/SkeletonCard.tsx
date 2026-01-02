import '../App.css'; // Importando CSS globalmente por enquanto

export const SkeletonCard = () => {
  return (
    <div className="card skeleton-card">
        <div className="skeleton-img"></div>
        <div className="skeleton-text short"></div>
        <div className="skeleton-text long"></div>
    </div>
  );
};