type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-1.5 lg:gap-1">
      <h1 className="text-2xl leading-[1.3] font-bold lg:text-[26px] lg:leading-[1.4]">{title}</h1>
      <p className="text-sm leading-normal text-content-secondary lg:text-[15px] lg:leading-[1.4]">
        {description}
      </p>
    </header>
  );
}
