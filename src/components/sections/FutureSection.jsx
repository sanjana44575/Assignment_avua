function BenefitCard({ item, images }) {
  return (
    <div className="rounded-[14px] border border-[#d9dfeb] bg-[#f8f9fd] p-3">
      <h4 className="m-0 text-[16px] text-[#141b34]">{item.title}</h4>
      <div className="mt-1.5 flex items-center gap-1.5">
        {item.iconColor ? (
          <span
            className="block h-3 w-3"
            style={{
              backgroundColor: item.iconColor,
              WebkitMaskImage: `url(${images[item.icon]})`,
              maskImage: `url(${images[item.icon]})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
            }}
          />
        ) : (
          <img src={images[item.icon]} alt="" className="h-3 w-3" />
        )}
        <span className="text-[13px] text-[#73798b]">{item.subtitle}</span>
      </div>
    </div>
  );
}

function FutureCard({ title, icon, description, benefits, tone, images }) {
  return (
    <article className={`rounded-2xl border border-[#dce2ee] bg-[#f0f2f8] p-[22px] ${tone}`}>
      <h3 className="mb-[14px] flex items-center gap-2.5 text-[19px] text-[#141b34]">
        <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-[#dde3ef] bg-white">
          <img src={images[icon]} alt="" className="h-[19px] w-[19px]" />
        </span>
        {title}
      </h3>
      <p className="m-0 text-[14px] leading-[1.55] text-[#747b8f]">{description}</p>
      <div className="mt-4 grid grid-cols-1 gap-[10px] lg:grid-cols-2">
        {benefits.map((item) => (
          <BenefitCard key={item.title} item={item} images={images} />
        ))}
      </div>
    </article>
  );
}

function FutureSection({ data, images }) {
  return (
    <section className="mt-2 rounded-t-[32px] border-t-2 border-[#b39dd6] bg-[#f7f7fa] py-11 lg:rounded-t-[64px] lg:py-[80px]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <header className="mx-auto mb-7 max-w-[860px] text-center lg:mb-[52px]">
          <span className="mb-2 inline-block text-[16px] text-[#7c3aed] lg:text-[20px]">{data.futureSection.eyebrow}</span>
          <h2 className="m-0 text-[30px] leading-[1.22] tracking-[-0.03em] text-[#141b34] lg:text-[44px]">
            {data.futureSection.headingLine1Prefix}
            <span className="text-[#7c3aed]">{data.futureSection.headingLine1Accent}</span>
            <br />
            {data.futureSection.headingLine2}
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] text-[15px] leading-[1.5] text-[#7f808d] lg:mt-[14px] lg:text-[21px]">
            {data.futureSection.description}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <FutureCard
            tone="border-t-[3px] border-t-[#7c3aed]"
            title={data.futureSection.employerTitle}
            icon={data.futureSection.employerIcon}
            description={data.futureSection.employerDescription}
            benefits={data.futureSection.employerBenefits}
            images={images}
          />
          <FutureCard
            tone="border-t-[3px] border-t-[#3f7bff]"
            title={data.futureSection.professionalTitle}
            icon={data.futureSection.professionalIcon}
            description={data.futureSection.professionalDescription}
            benefits={data.futureSection.professionalBenefits}
            images={images}
          />
        </div>
      </div>
    </section>
  );
}

export default FutureSection;
