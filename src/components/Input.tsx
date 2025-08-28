// Componente de entrada para la calculadora
import { useState } from 'react';

interface InputProps {
    id: string;
    name: string;
    label: string;
    icon: string;
}

const Input = ({ id, name, label, icon }: InputProps) => {
    const [value, setValue] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    };

    return (
        <>
            <div className='flex flex-col mb-8 bg-white dark:text-white  p-4 rounded-lg shadow-md'>
                <label className='font-bold text-gray-500 mb-2 text-left' htmlFor={id}>{label} </label>

                <input type="text" value={value} onChange={handleChange} name={name} id={id}
                    className='bg-green-100 text-green-800 rounded w-full cursor-pointer focus-outline-1 focus:outline-green-900 text-right pr-4 text-2xl'
                    placeholder='0' />
                <p className='text-red-500 text-left mt-1'>No puede estar vacío</p>

                <span className='text-2xl text-left absolute text-black mt-8 left-40'>
                    {icon}
                </span>
            </div>
        </>
    );
}

export default Input;