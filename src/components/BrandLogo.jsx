import { profile } from '../data/profile';

export default function BrandLogo({ showSubtitle = true, size = 'md' }) {
  return (
    <span className={`brand-logo brand-logo--${size}`}>
      <span className="brand-logo__mark" aria-hidden="true">
        <img
          src="/logo-at.jpg"
          alt=""
          className="brand-logo__img"
          draggable="false"
        />
      </span>

      <span className="brand-logo__text">
        <span className="brand-logo__name">{profile.brandName}</span>
        {showSubtitle && <span className="brand-logo__subtitle">Portfolio</span>}
      </span>
    </span>
  );
}
