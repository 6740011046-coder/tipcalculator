"use client";
import { useState } from "react";
function BillInput({
  bill,
  setBill,
}: {
  bill: number;
  setBill: (value: number) => void;
}) {
  return (
    <div>
      <label className="block mb-2 font-semibold text-gray-700">
        Bill
      </label>

      <input
        type="number"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
        className="w-full border rounded-lg px-3 py-2 mb-6"
      />
    </div>
  );
}

function TipButton({
  isTipSelected,
  onSelect,
}: {
  isTipSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full py-2 rounded-lg font-bold mb-6 ${
        isTipSelected
          ? "bg-gray-700 text-white"
          : "bg-gray-200 text-black"
      }`}
    >
      5%
    </button>
  );
}

function ResultBox({
  title,
  amount,
}: {
  title: string;
  amount: number;
}) {
  return (
    <div className="bg-white rounded-xl p-5 flex justify-between shadow">
      <p className="font-semibold text-gray-700">{title}</p>
      <p className="text-xl font-bold">${amount.toFixed(2)}</p>
    </div>
  );
}


export default function TipCalculator() {
  const [bill, setBill] = useState<number>(0);
  const [isTipSelected, setIsTipSelected] = useState<boolean>(false);

  const [tipAmount, setTipAmount] = useState<number>(0);
  const [totalAmount, setTotalAmount] = useState<number>(0);

  const handleTipSelect = () => {
    setIsTipSelected(true);
  };

  const handleCalculate = () => {
    let tipPercent = 0;

    if (isTipSelected) {
      tipPercent = 5;
    }

    const tip = (bill * tipPercent) / 100;
    const total = bill + tip;

    setTipAmount(tip);
    setTotalAmount(total);
  };

  const handleReset = () => {
    setBill(0);
    setIsTipSelected(false);
    setTipAmount(0);
    setTotalAmount(0);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#fdf6e3]">
      <div className="w-[800px] bg-white rounded-2xl shadow-xl flex overflow-hidden border-2 border-gray-200">

        
        <div className="w-1/2 p-10 bg-[#fffaf0]">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Calculator
          </h2>
          <BillInput bill={bill} setBill={setBill} />
          <label className="block mb-2 font-semibold text-gray-700">
            Tip
          </label>
          <TipButton
            isTipSelected={isTipSelected}
            onSelect={handleTipSelect}
          />
          <button
            onClick={handleCalculate}
            className="w-full py-3 rounded-lg bg-gray-800 text-white font-bold"
          >
            Calculate
          </button>
        </div>

        
        <div className="w-1/2 bg-[#f5f5f5] p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <ResultBox title="Tip Total" amount={tipAmount} />
            <ResultBox title="Bill Total" amount={totalAmount} />
          </div>

          <button
            onClick={handleReset}
            className="mt-10 w-full py-3 bg-gray-300 rounded-lg font-bold"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
