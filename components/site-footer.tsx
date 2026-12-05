import { site } from '@/content/site';
import { BrandLogo } from '@/components/brand-logo';
import { ExternalLink } from '@/components/external-link';
import { ThemeSelector } from '@/components/theme-selector';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section__inner site-footer__band">
        <div className="section-stack section-stack--tight">
          <BrandLogo className="brand-logo--footer" />
          <ul className="footer-links">
            <li>
              <ExternalLink href={site.links.linkedIn}>LinkedIn</ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.links.cursor}>Cursor</ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.links.vijay}>vijay.ai</ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.links.uxengineer}>
                uxengineer.ai
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={site.links.interaction}>
                interaction.dev
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>
      <ThemeSelector />
      <div className="section__inner site-footer__legal">
        <div className="footer-meta">
          <p className="vc-muted">{site.footer.copyright}</p>
          <p className="footer-attribution">
            Run by{' '}
            <a href={site.hubUrl} rel="author">
              {site.person.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
