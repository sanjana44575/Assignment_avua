function ChallengeCard({ title, titleIcon, items, images, tone }) {
  return (
    <article className={`h-full rounded-[18px] border border-[#e4e8f1] bg-white p-6 ${tone}`}>
      <h3 className="mb-[18px] flex items-center gap-3 text-[18px] text-[#141b34]">
        <img src={images[titleIcon]} alt="" className="h-6 w-6" />
        {title}
      </h3>
      <div className="grid gap-[10px]">
        {items.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-xl border border-[#eef1f8] bg-[#f8f9fd] p-[14px]"
          >
            <img src={images[item.icon]} alt="" className="mt-[3px] h-4 w-4" />
            <div>
              <h4 className="m-0 text-[15px] text-[#141b34]">{item.title}</h4>
              <p className="mt-1 text-[13px] leading-[1.5] text-[#7d818d]">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function ChallengesSection({ data, images }) {
  return (
    <section className="bg-[#f2f0f8] py-[70px]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <header className="mx-auto mb-7 max-w-[860px] text-center lg:mb-[52px]">
          <h2 className="m-0 text-[30px] leading-[1.22] tracking-[-0.03em] text-[#141b34] lg:text-[44px]">
            {data.challengesSection.headingPrefix}
            <span className="text-[#7c3aed]">{data.challengesSection.headingAccent}</span>
            {data.challengesSection.headingSuffix}
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] text-[15px] leading-[1.5] text-[#7f808d] lg:mt-[14px] lg:text-[21px]">
            {data.challengesSection.description}
          </p>
        </header>

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
          <ChallengeCard
            tone="border-t-[3px] border-t-[#7c3aed]"
            title={data.challengesSection.employerTitle}
            titleIcon={data.challengesSection.employerTitleIcon}
            items={data.challengesSection.employerItems}
            images={images}
          />

          <div className="mx-auto self-center lg:mx-0 lg:flex lg:h-full lg:items-center">
            <div className="grid h-11 w-11 place-items-center rounded-[10px] bg-white text-[20px] font-semibold text-[#7c3aed] shadow-[0_6px_16px_rgba(129,110,176,0.2)]">
            {data.challengesSection.versusLabel}
            </div>
          </div>

          <ChallengeCard
            tone="border-t-[3px] border-t-[#3f7bff]"
            title={data.challengesSection.professionalTitle}
            titleIcon={data.challengesSection.professionalTitleIcon}
            items={data.challengesSection.professionalItems}
            images={images}
          />
        </div>
      </div>
    </section>
  );
}

export default ChallengesSection;
