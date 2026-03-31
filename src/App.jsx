import React, { useState } from 'react'

const App = () => {

  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [wUnit, setWUnit] = useState('kg');
  const [hUnit, setHUnit] = useState('cm');
  const [unitColorWeight, setUnitColorWeight] = useState(1);
  const [unitColorHeight, setUnitColorHeight] = useState(1);
  const [ft, setFt] = useState('');
  const [inch, setInch] = useState('')

  const [bmi, setBmi] = useState(null);

  function calculateBMI(weight, height){
    if(wUnit === 'lbs'){
      weight = weight * 0.45359237;
    }
    
    const w = parseFloat(weight);
    const h = parseFloat(height)/100;

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) return;

    const newBMI = w/(h*h)
    setBmi(newBMI.toFixed(2));

    const cat = getBmiCategory(newBMI);
    setCategory(cat)
  }

  function calculateBMI2(weight, ft, inch){
    let w = parseFloat(weight);
    let f = parseFloat(ft);
    let i = parseFloat(inch);

    if (isNaN(w) || isNaN(f) || isNaN(i)) return;

    if(wUnit === 'lbs'){
      w = w * 0.45359237;
    }
    let heightCM = (f*30.48) + (i*2.54);
    let h = heightCM / 100;

    if(w <= 0  || h <= 0) return;
    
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
    <div className='h-screen w-screen bg-black flex justify-start flex-col items-center gap-20'>
      <div className='flex justify-center p-10 '>
        <h1 className='font-extrabold text-9xl text-white drop-shadow-[0_0_1px_black]'>BMI CALCULATOR</h1>
      </div>
        <div className='bg-white/10 h-[50%] w-[25%] rounded-2xl shadow-2xl p-10 '>
          <form action="submit" onSubmit={(e)=>{
            e.preventDefault();
            hUnit==='ft' ? calculateBMI2(weight, ft, inch) : calculateBMI(weight,height);

          }}>
            <div className='mb-10'>
            <h3 className='font-semibold my-2 text-2xl text-white'>Weight({wUnit}):</h3>
            <div className='flex justify-between '>
              <input type="number" className='border-b w-full outline-none text-lg text-white' placeholder='Enter your weight' value={weight} onChange={(e)=>setWeight(e.target.value)}/>
              <div className='flex ml-2 '>
                <button type='button' className= {`border w-12 rounded ${!unitColorWeight?'bg-white' :"bg-gray-400"} active:scale-95`} onClick={()=>{
                  setUnitColorWeight(1)
                  setWUnit('kg')
                }}>kg</button>
                <button type='button' className= {`border w-12 rounded ${unitColorWeight?'bg-white' :"bg-gray-400"} active:scale-95`} onClick={()=>{
                  setUnitColorWeight(0)
                  setWUnit('lbs')
                }}>lbs</button>
              </div>
            </div>
          </div>
          <div>
            <h3 className='font-semibold my-2 text-2xl text-white'>Height({hUnit}):</h3>
            <div className='flex justify-between'>
              {!unitColorHeight?
              <>
              <input type="number" className='border-b w-full outline-none text-lg text-white' placeholder='ft' value={ft} onChange={(e)=>setFt(e.target.value)}/>
              <input type="number" className='border-b w-full outline-none text-lg text-white' placeholder='inch' value={inch} onChange={(e)=>setInch(e.target.value)}/>
              </> : <>
              <input type="number" className='border-b w-full outline-none text-lg text-white ' placeholder={!unitColorHeight?'ft.':'Enter your height'} value={height} onChange={(e)=>setHeight(e.target.value)}/></>}
              <div className='flex ml-2 '>
                <button type='button' className= {`border w-12 rounded ${!unitColorHeight?'bg-white' :"bg-gray-400" } active:scale-95`} onClick={()=>{
                  setUnitColorHeight(1)
                  setHUnit('cm')
                }}>cm</button>
                <button type='button' className= {`border w-12 rounded ${unitColorHeight?'bg-white' :"bg-gray-400"} active:scale-95`} onClick={()=>{
                  setUnitColorHeight(0)
                  setHUnit('ft')
                }}>ft</button>
              </div>
            </div>
            
          </div>
          

          <div className='my-5 flex justify-between items-center'>
            <button className='border-black px-5 py-1 rounded-lg cursor-pointer active:scale-95 bg-gray-600 text-white' type='button' onClick={()=>{
              setWeight(''); setHeight(''); setBmi(''); setCategory(''); setFt(''); setInch('');
            }}>Clear</button>
            <button type='submit' className='border px-5 py-1 rounded-lg text-xl font-semibold cursor-pointer active:scale-95 bg-white'>Calculate BMI</button>
          </div>

          </form>

          <div className='flex flex-col items-center justify-between h-[32%]'>
            <h3 className='text-2xl font-bold text-white'>Your BMI is:</h3>
            <h2 className={`text-6xl font-bold text-white text-shadow-lg w-80 whitespace-nowrap flex items-baseline justify-center py-2 rounded-2xl shadow-2xl`} style={{backgroundColor: category?.color}}>{bmi?(<>
            {bmi}<span className='text-2xl'>kg/m<sup>2</sup></span> 
            </>):'--'} </h2>
          </div>

        </div>
    </div>
  )
}

export default App