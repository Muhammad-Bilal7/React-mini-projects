type ScreenProps = {
  value: string;
};

const Screen = ({ value }: ScreenProps) => {
  return (
    <div className="mb-4 flex h-20 w-full items-center justify-end overflow-hidden rounded-lg bg-[#151515] px-3">
      <p
        className="w-full overflow-x-auto whitespace-nowrap text-right text-2xl font-semibold text-white sm:text-4xl"
        title={value}
      >
        {value}
      </p>
    </div>
  );
};

export default Screen;
