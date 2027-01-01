export default function SiteFooter({ content }) {
  const email = content.contact?.bookingEmail;
  const socialLinks = content.contact?.socialLinks || [];
  const profileLinks = content.heroReleaseLinks || [];

  return (
    <footer className="site-footer border-t border-white/10 bg-[#070605] pt-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="gold-rule" />
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-serif text-3xl font-semibold uppercase tracking-[0.16em] text-ivory">
              {content.labelName}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-stone-400">
              Music by Levine, plus mixing, visuals, and the life around the work.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {email ? (
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-stone-200 hover:text-white"
              >
                Contact Levine
              </a>
            ) : null}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer external"
                  className="chip-link"
                >
                  {social.label}
                </a>
              ))}
              {profileLinks.map((platform) => (
                <a
                  key={platform.label}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer external"
                  className="chip-link"
                >
                  {platform.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="text-[0.68rem] uppercase tracking-[0.22em] text-stone-500">
          Preview of Enivel Records. Existing Levine links stay in place.
        </p>
      </div>
    </footer>
  );
}
