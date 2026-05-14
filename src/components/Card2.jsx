import React from 'react'
import image1 from "../assets/image1.avif"
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { DecrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';

function Card2({name,price,image,id,qty}) {

    let dispatch=useDispatch()
  return (

    // Left side of Cart:-
    <div className='w-[100%] h-[120px] p-2 shadow-lg flex justify-between'>

        {/* Image portion of cart:- */}
        <div className='w-[60%] h-[100%] flex gap-5'>
            <div className='w-[60%] h-[100%] overflow-hidden rounded-lg'>
                <img src={image} alt="" className='object-cover' />
            </div>

            {/* Name and quantity portion:- */}
            <div className='w-[40%] h-[100%] flex flex-col gap-3'>
                <div className='text-lg font-semibold text-gray-600'>{name}</div>
                <div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg shadow-lg overflow-hidden font-semibold border-2 border-green-300 text-xl'>
                    <buttton className='w-[30%] h-[100%] bg-white text-green-400 flex justify-center items-center hover:bg-gray-300 cursor-pointer' onClick={()=>qty>1?dispatch(DecrementQty(id)):1}>-</buttton>
                    <span className='w-[40%] h-[100%] bg-slate-200 text-green-400 flex justify-center items-center'>{qty}</span>
                    <button className='w-[30%] h-[100%] bg-white text-green-400 flex justify-center items-center hover:bg-gray-300 cursor-pointer' onClick={()=>{dispatch(IncrementQty(id))}}>+</button>
                </div>
            </div>
        </div>
    
        {/* Right side of cart:- */}
        <div className='flex flex-col justify-start items-end gap-6'>
            <span className='text-xl text-green-400 font-semibold'>Rs {price}/-</span>
            <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))} />
        </div>
    </div>
  )
}

export default Card2