import CurrencySwap from "@components/swapForm/SwapForm";

function App() {
  return (
    <div className="max-w-[600px] mx-auto p-2 sm:p-5 animate-fade-in">
      <div className="flex flex-col justify-center bg-white/75 backdrop-blur-xl border border-white/40 rounded-2xl shadow-2xl p-3 md:p-6">
        <div className="inset-0 bg-linear-to-br from-indigo-50 to-white opacity-70" />
        <CurrencySwap />
      </div>
    </div>
  );
}

export default App;
