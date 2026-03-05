type StackedShowcaseProps = {
  images: [string, string, string];
};

const StackedShowcase = ({ images }: StackedShowcaseProps) => {
  return (
    <div className="relative h-[300px] sm:h-[360px] lg:h-[430px] w-full max-w-2xl mx-auto">
      <div className="stack-card translate-x-0 translate-y-0 rotate-[-7deg] opacity-60">
        <img src={images[0]} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="stack-card translate-x-3 sm:translate-x-5 translate-y-2 sm:translate-y-3 rotate-[5deg] opacity-75 animate-float-slow">
        <img src={images[1]} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="stack-card translate-x-0 translate-y-0 rotate-0 shine-line animate-float-medium">
        <img src={images[2]} alt="" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

export default StackedShowcase;
