import React, { useState } from 'react'

const App = () => {

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");

  const [bmi, setBmi] = useState(null);

  function calculateBMI(weight, height){
    const w = parseFloat(weight);
    const h = parseFloat(height)/100;

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return;

    const newBMI = w/(h*h)
    setBmi(newBMI.toFixed(2));

    const cat = getBmiCategory(newBMI);
    setCategory(cat)
  }

  const [category, setCategory] = useState('');
  function getBmiCategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", color: "#60a5fa" }; // blue
  if (bmi < 25) return { label: "Normal", color: "#4ade80" }; // green
  if (bmi < 30) return { label: "Overweight", color: "#facc15" }; // yellow
  return { label: "Obese", color: "#ef4444" }; // red
  }


  return (
    <div className='h-screen w-screen bg-linear-to-br from-teal-500 to-violet-500 flex justify-start flex-col items-center gap-20'>
      <div className='flex justify-center p-10 '>
        <h1 className='font-extrabold text-9xl text-white drop-shadow-[0_0_1px_black]'>BMI CALCULATOR</h1>
      </div>
        <div className='bg-white/10 h-[50%] w-[25%] rounded-2xl shadow-2xl p-10 '>
          <form action="submit" onSubmit={(e)=>{
            e.preventDefault();
            calculateBMI(weight,height);

          }}>
            <div className='mb-10'>
            <h3 className='font-semibold my-2 text-2xl text-blue-900'>Weight(kg):</h3>
            <input type="number" className='border-b w-full outline-none text-xl' placeholder='Enter your weight' value={weight} onChange={(e)=>setWeight(e.target.value)}/>
          </div>
          <div>
            <h3 className='font-semibold my-2 text-2xl text-blue-900'>Height(cm):</h3>
            <input type="number" className='border-b w-full outline-none text-xl' placeholder='Enter your height' value={height} onChange={(e)=>setHeight(e.target.value)}/>
          </div>
          

          <div className='my-5 flex justify-between items-center'>
            <button className='border-black px-5 py-1 rounded-lg cursor-pointer active:scale-95 bg-gray-600 text-white' type='button' onClick={()=>{
              setWeight(''); setHeight(''); setBmi(''); setCategory('');
            }}>Clear</button>
            <button type='submit' className='border px-5 py-1 rounded-lg text-xl font-semibold cursor-pointer active:scale-95 bg-linear-to-tl from-teal-500 to-purple-500'>Calculate BMI</button>
          </div>

          </form>

          <div className='flex flex-col items-center justify-between h-[32%]'>
            <h3 className='text-2xl font-bold text-blue-900'>Your BMI is:</h3>
            <h2 className={`text-6xl font-bold text-blue-900 text-shadow-lg w-80 whitespace-nowrap flex items-baseline justify-center py-2 rounded-2xl shadow-2xl`} style={{backgroundColor: category?.color}}>{bmi?(<>
            {bmi}<span className='text-2xl'>kg/m<sup>2</sup></span> 
            </>):'--'} </h2>
          </div>

        </div>
    </div>
  )
}

export default App