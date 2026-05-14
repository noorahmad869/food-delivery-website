import React from 'react'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import image1 from "../assets/image1.avif"
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card({name,image,id,price,type}) {

    let dispatch=useDispatch()
  return (

    // Creating Card section:-
    <div className='w-[320px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300'>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
            <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='text-2xl font-semibold'>
            {name}
        </div>
        <div className='w-[100%] flex justify-between items-center '>
            <div className='font-bold text-lg text-green-500'>Rs.{price}/-</div>
            <div className='flex justify-center items-center gap-2 text-lg font-semibold text-green-500'>{type=== "veg" ?<LuLeafyGreen /> : <GiChickenOven />} <span>{type}</span></div>
        </div>
        <button className='w-[100%] p-3 bg-green-200 rounded-lg text-gray-700 text-[18px] hover:bg-green-300 transition-all font-bold' onClick={()=>{dispatch(AddItem({id:id, name:name, image:image, price:price, qty:1})),toast.success("Item Added")}}>Add to dish</button>
    </div>
  )
}

export default Card