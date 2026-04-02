function ProcessSection({ data, images }) {
  return (
    <section className="bg-white py-[76px]">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))]">
        <header className="mx-auto mb-7 max-w-[860px] text-center lg:mb-[52px]">
          <span className="mb-2 inline-block text-[16px] text-[#7c3aed] lg:text-[20px]">{data.processSection.eyebrow}</span>
          <h2 className="m-0 text-[30px] leading-[1.22] tracking-[-0.03em] text-[#141b34] lg:text-[44px]">
            {data.processSection.headingPrefix}
            <span className="text-[#7c3aed]">{data.processSection.headingAccent}</span>
            {data.processSection.headingSuffix}
          </h2>
          <p className="mx-auto mt-3 max-w-[900px] text-[15px] leading-[1.5] text-[#7f808d] lg:mt-[14px] lg:text-[21px]">
            {data.processSection.description}
          </p>
        </header>

        <div className="relative grid grid-cols-1 gap-[22px] lg:grid-cols-4">
          <div className="absolute left-20 right-20 top-9 hidden h-px bg-[#dbe1ee] lg:block" aria-hidden="true" />
          {data.processSection.steps.map((step) => (
            <article key={step.title} className="relative z-[1] text-center">
              <div className="mx-auto grid h-[74px] w-[74px] place-items-center rounded-full border border-[#dce2ee] bg-[#f4f1f9]">
                {step.iconColor ? (
                  <span
                    className="block h-[25px] w-[25px]"
                    style={{
                      backgroundColor: step.iconColor,
                      WebkitMaskImage: `url(${images[step.icon]})`,
                      maskImage: `url(${images[step.icon]})`,
                      WebkitMaskRepeat: 'no-repeat',
                      maskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskPosition: 'center',
                      WebkitMaskSize: 'contain',
                      maskSize: 'contain',
                    }}
                  />
                ) : (
                  <img src={images[step.icon]} alt="" className="h-[25px] w-[25px]" />
                )}
              </div>
              <h3 className="mb-2 mt-4 text-[18px] text-[#141b34]">{step.title}</h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#7e8190]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
