interface PageBannerProps {
  title: string
  intro?: string
  script?: string
}

export default function PageBanner({ title, intro, script }: PageBannerProps) {
  return (
    <section className="page-banner">
      <img
        className="page-banner__splash"
        src="/images/decor/splash.png"
        alt=""
        aria-hidden="true"
      />
      <div className="container page-banner__inner">
        <div>
          {script && <span className="script page-banner__script">{script}</span>}
          <h1 className="page-banner__title">{title}</h1>
          {intro && <p className="page-banner__intro">{intro}</p>}
        </div>
      </div>
    </section>
  )
}
