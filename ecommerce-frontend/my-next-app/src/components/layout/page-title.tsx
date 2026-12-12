type PageTitleProps = {
  title: string;
  trail?: string[];
};

// The pale title band from the Figma file: heading + breadcrumb,
// left-aligned inside the same 1170px container as the navbar.
export default function PageTitle({
  title,
  trail = ["Home", "Pages"],
}: PageTitleProps) {
  return (
    <section className="w-full bg-[#F6F5FF]">
      <div className="mx-auto h-[170px] w-full max-w-[1170px] px-4 pt-[46px] sm:h-[220px] sm:pt-[70px] lg:h-[286px] lg:pt-[94px]">
        <h1 className="font-sans text-[30px] font-bold leading-tight text-[#101750] lg:text-[36px]">
          {title}
        </h1>
        <nav aria-label="Breadcrumb" className="mt-1.5 font-body text-[16px]">
          <ol className="flex flex-wrap items-center">
            {trail.map((item) => (
              <li key={item} className="text-black">
                {item}
                <span aria-hidden className="mx-1.5">
                  .
                </span>
              </li>
            ))}
            <li aria-current="page" className="text-[#FB2E86]">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
