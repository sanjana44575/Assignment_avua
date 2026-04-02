import arrow from '../../assets/arrows.png';

function WhySection({ data, images }) {
  return (
    <section className="mt-2 rounded-t-[32px] border-t-2 border-[#b39dd6] bg-[#f7f7fa] py-11 lg:rounded-t-[64px] lg:py-[80px]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <header className="mx-auto mb-7 max-w-[860px] text-center lg:mb-[52px]">
          <h2 className="m-0 text-[30px] leading-[1.22] tracking-[-0.03em] text-[#141b34] lg:text-[44px]">
            {data.whySection.headingPrefix}
            <span className="text-[#7c3aed]">{data.whySection.headingAccent}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] text-[15px] leading-[1.5] text-[#7f808d] lg:mt-[14px] lg:text-[21px]">
            {data.whySection.description}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
          {data.whySection.cards.map((card, index) => (
            <article
              key={card.title}
              className="relative min-h-0 rounded-2xl border border-[#e4e8f1] bg-white p-[26px] lg:min-h-[247px]"
            >
              <img src={images[card.icon]} alt="" className="h-10 w-10 rounded-[11px] bg-[#f1ecf9] p-2" />
              <h3 className="mb-[10px] mt-4 text-[18px] text-[#141b34]">{card.title}</h3>
              <p className="m-0 text-[15px] leading-[1.5] text-[#7d818d]">{card.description}</p>
              {index < data.whySection.cards.length - 1 && (
                <span className="absolute -right-5 top-1/2 z-10 hidden h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full bg-[#7c3aed] shadow-[0_8px_20px_rgba(124,58,237,0.26)] lg:flex">
                  <img src={arrow} alt="" className="h-[14px] w-[14px]" />
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhySection;
