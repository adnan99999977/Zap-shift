import React, { useRef, useState } from "react";

const EnterCode = () => {
  const inputsRef = useRef([]);
  const [code, setCode] = useState(new Array(6).fill(""));

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

 

  return (
    <div className="flex justify-center outline outline-primary rounded-xl px-10 items-center py-7">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold">Enter Code</h1>
        <p className="text-gray-600 mt-1 mb-6">
          Enter 6 digit code that we sent in your email address
        </p>

        <div className="flex gap-2 justify-between">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-12 h-12 text-center text-xl border rounded-lg focus:outline-primary"
            />
          ))}
        </div>

        <button
        
          className="w-full mt-4 bg-[#D7F484] hover:bg-[#cbe65d] text-black font-semibold py-2 rounded-lg transition"
        >
          Verify Code
        </button>
      </div>
    </div>
  );
};

export default EnterCode;
