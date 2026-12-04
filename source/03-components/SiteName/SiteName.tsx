import clsx from 'clsx';
import { GessoComponent } from 'gesso';
import Link from 'next/link';
import { JSX } from 'react';
import styles from './site-name.module.css';

interface SiteNameProps extends GessoComponent {
  siteName: string;
  url?: string;
  title?: string;
}

function SiteName({
  siteName,
  url = '/',
  title = 'Home',
  modifierClasses,
}: SiteNameProps): JSX.Element {
  return (
    <Link
      href={url}
      title={title}
      rel="home"
      className={clsx(styles['site-name'], modifierClasses)}
    >
      <span className={clsx(styles.text, 'h1')}>{siteName}</span>
    </Link>
  );
}

export default SiteName;
export type { SiteNameProps };
