// Small reusable pieces that map to Figma components (Button, Logo,
// Social Media card, Pagination, section headings).

export function Button({ variant = 'primary', icon, iconPosition = 'right', href, children, ...rest }) {
  const Tag = href ? 'a' : 'button';
  const iconEl = icon ? <img src={icon} alt="" width="24" height="24" /> : null;
  return (
    <Tag className={`btn btn--${variant}`} href={href} {...rest}>
      {iconPosition === 'left' && iconEl}
      <span>{children}</span>
      {iconPosition === 'right' && iconEl}
    </Tag>
  );
}

export function Logo({ light = false }) {
  return (
    <a href="#home" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Brooklyn — home">
      <span className="logo__mark">B</span>
      <span className="logo__name">Brooklyn</span>
    </a>
  );
}

export function SocialLinks({ items, className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {items.map((item, i) => (
        <li key={i}>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`social ${item.alwaysActive ? 'is-active' : ''} ${item.hoverIcon ? 'has-hover-icon' : ''}`}
            aria-label={`Social profile ${i + 1}`}
          >
            <img className="social__icon" src={item.icon} alt="" width="18" height="18" />
            {item.hoverIcon && (
              <img className="social__icon social__icon--hover" src={item.hoverIcon} alt="" width="18" height="18" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Pagination() {
  return <img className="pagination" src="./assets/pagination.svg" alt="" width="70" height="8" />;
}

export function SectionHeading({ title, subtitle, align = 'center', className = '' }) {
  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      <h2 className="h1">{title}</h2>
      {subtitle && <p className="section-heading__sub">{subtitle}</p>}
    </div>
  );
}
