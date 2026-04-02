function HeroSection({ data, images }) {
  return (
    <section className="bg-[#f2f0f7]">
      <div className="bg-[#3d216d]">
        <div className="mx-auto flex min-h-12 w-[min(1160px,calc(100%-48px))] flex-wrap items-center justify-center gap-4 py-2 text-[#efe8ff] lg:gap-10 lg:py-0">
          {data.trustBar.map((item) => (
            <div key={item.text} className="flex items-center gap-2 whitespace-nowrap text-[13px] lg:text-[14px]">
              <img
                src={images[item.icon]}
                alt=""
                className={item.icon === 'starsIcon' ? 'h-auto w-[82px]' : 'h-4 w-4'}
              />
              <span className={item.isRating ? 'font-medium text-[#ffd447]' : ''}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-1 items-center gap-8 py-12 lg:grid-cols-[1fr_1.2fr] lg:py-[82px]">
        <div className="max-w-[560px]">
          <div className="mb-5 inline-flex items-center gap-2">
            <img src={images.energyBadgeIcon} alt="" className="h-[30px] w-[30px]" />
            <span className="rounded-xl bg-[#e9e2f7] px-3 py-2 text-[13px] leading-none text-[#1d253d] lg:text-[20px]">
              {data.hero.badgeText}
            </span>
          </div>

          <h1 className="m-0 text-[34px] leading-[1.2] tracking-[-0.03em] text-[#141b34] lg:text-[52px]">
            {data.hero.headingLine1}
            <br />
            {data.hero.headingLine2Prefix}
            <span className="text-[#7c3aed]">{data.hero.headingAccent}</span>
            {data.hero.headingLine2Suffix}
          </h1>

          <p className="mb-6 mt-4 text-[16px] leading-[1.5] text-[#6f707b] lg:mb-[32px] lg:mt-[24px] lg:text-[22px]">
            {data.hero.description}
          </p>

          <div className="flex flex-col gap-4 lg:flex-row">
            <button
              type="button"
              className="cursor-pointer whitespace-nowrap rounded-[14px] border-0 bg-gradient-to-r from-[#9f63f4] to-[#4f2b8e] px-5 py-3.5 text-[15px] font-semibold leading-none text-white lg:px-7 lg:py-4 lg:text-[18px]"
            >
              {data.hero.primaryCta}
            </button>
            <button
              type="button"
              className="cursor-pointer whitespace-nowrap rounded-[14px] border border-[#d8cdec] bg-[#e9e2f5] px-5 py-3.5 text-[15px] font-semibold leading-none text-[#19233b] lg:px-7 lg:py-4 lg:text-[18px]"
            >
              {data.hero.secondaryCta}
            </button>
          </div>
        </div>

        <div>
          <img
            src={images.heroFrame}
            alt={`${data.label} hiring dashboard`}
            className="ml-auto block w-full max-w-[700px]"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
