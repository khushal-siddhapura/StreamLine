// AuthImagePattern component
const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex items-center justify-center bg-base-200 p-12 h-full">
      <div className="max-w-md text-center w-full">
        <div className="grid grid-cols-3 gap-3 mb-8 mx-auto w-[70%]">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg bg-blue-950 animate-alternate-pulse
                ${i % 2 === 0 ? "delay-300" : "delay-800"}`}
            />
          ))}
        </div>
        <h2 className="text-3xl font-bold mb-4">{title}</h2>
        <p className="text-base-content/80 text-lg px-4">{subtitle}</p>
      </div>
    </div>
  );
};

export default AuthImagePattern;
