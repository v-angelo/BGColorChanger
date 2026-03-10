import React from 'react';

function Buttons({ color, setColor }) {

    // Random color generator
    const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'pink', 'indigo', 'gray', 'teal', 'amber', 'lime', 'rose', 'emerald', 'olive'];
    const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];

    const getRandomColor = () => {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomShade = shades[Math.floor(Math.random() * shades.length)];
        const randomTheme = `${randomColor}-${randomShade}`;
        // console.log(randomTheme);        
        return `bg-${randomTheme}`;
    };

    return (
        <div className='p-3 rounded-lg shadow-2xl bg-slate-700'>
            <h1 className='text-xl text-center font-semibold bg-white mb-3 p-2 rounded'>{color.slice(3)}</h1>
            <section className='grid grid-cols-2 grid-rows-2 w-70 gap-2'>
                <button onClick={() => setColor("bg-red-500")} className='p-3 font-semibold bg-red-500 cursor-pointer hover:ring-2 active:opacity-85 rounded'>Red</button>
                <button onClick={() => setColor("bg-blue-500")} className='p-3 font-semibold bg-blue-500 cursor-pointer hover:ring-2 active:opacity-85 rounded'>Blue</button>
                <button onClick={() => setColor("bg-green-500")} className='p-3 font-semibold bg-green-500 cursor-pointer hover:ring-2 active:opacity-85 rounded'>Green</button>
                <button onClick={() => setColor("bg-yellow-500")} className='p-3 font-semibold bg-yellow-500 cursor-pointer hover:ring-2 active:opacity-85 rounded'>Yellow</button>
                <button onClick={() => setColor(getRandomColor)} className='p-3 font-semibold bg-black text-white cursor-pointer hover:ring-2 hover:ring-white active:opacity-85 rounded col-start-1 col-end-3'>Random</button>
            </section>
        </div>
    );
}

export default Buttons;