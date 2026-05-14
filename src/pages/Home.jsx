import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import Categories from '../Category'
import Card from '../components/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'

function Home() {

  // Foods Filter:-
  let {cate,setCate,input,showCart,setShowCart}=useContext(dataContext)

  function filter(category){
    if(category==="All"){
      setCate(food_items)
    }
    else{
      let newList= food_items.filter((item)=>(item.food_category === category))
      setCate(newList)
    }
  }

  let items=useSelector(state=>state.cart)

  // Items purchase Total:-
  let subtotal= items.reduce((total,item)=>total+item.qty*item.price,0)
  let deliveryFee=20;
  let taxes=subtotal*0.5/100;
  let total=Math.floor(subtotal+deliveryFee+taxes);
  


  return (
    <div className='bg-slate-200 min-h-[100vh]'>
      <Nav/>

      {/* Search bar filter:- */}
      {!input?  
      <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
        {Categories.map((item)=>{
          return (
          <div className='h-[140px] w-[150px] bg-white flex flex-col items-start justify-start gap-5 p-5 text-[20px] font-semibold text-gray-700 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200 ' onClick={()=>filter(item.name)}>
            {item.icon}
            {item.name}
          </div>
          );
        })}
      </div>  : null
    }

      
    {/* filter dishes according to Category filter:- */}
      <div>
        <div className='w-[100%] flex flex-wrap justify-center items-center gap-5 px-[55px] pt-8 pb-8 '>
          {cate.length>1? 
        cate.map((item)=>(
            <Card name={item.food_name} image={item.food_image} id={item.id} type={item.food_type} price={item.price} />
          )):<div className='text-2xl text-center text-gray-700 font-semibold'>No Dish Found...</div>  
        }
          
        </div>
      </div>

    {/* Cart Section:- */}
      <div className={`w-[100%] md:w-[40vw] h-[100vh] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto ${showCart? "translate-x-0" : "translate-x-full"}`}>
          <header className='w-[100%] flex justify-between items-center'>
            <span className='text-green-400 font-semibold text-[18px]'>Order items</span>
            <RxCross2 className='w-[30px] h-[30px] text-green-400 font-semibold text-[18px] cursor-pointer hover:text-gray-600' onClick={()=>setShowCart(false)}/>
          </header>
    {/* Card2 section:- */}
          {items.length>0?
          <div>
          <div className='w-[100%] flex flex-col mt-9 gap-8'>
            {items.map((item)=>(
              <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}/>
            ))}
          </div>

    {/* prices section */}
          <div className='w-[100%] border-t-2 border-b-2 border-gray-500 mt-7 flex flex-col gap-2 p-8'>
            <div className='w-[100%] flex flex-row justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
              <span className='text-lg font-semibold text-green-400'>Rs. {subtotal}/-</span>
            </div>
            <div className='w-[100%] flex flex-row justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
              <span className='text-lg font-semibold text-green-400'>Rs. {deliveryFee}/-</span>
            </div>
            <div className='w-[100%] flex flex-row justify-between items-center'>
              <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
              <span className='text-lg font-semibold text-green-400'>Rs. {taxes}/-</span>
            </div>
          </div>
          
          {/* Grand total:- */}
             <div className='w-[100%] flex flex-row justify-between items-center p-8'>
              <span className='text-2xl text-gray-600 font-semibold'>Total</span>
              <span className='text-2xl font-semibold text-green-400'>Rs. {total}/-</span>
            </div>

            <div className='flex items-center justify-center'>
              <button className='w-[80%] p-3 bg-green-200 rounded-lg text-gray-700 text-[18px] hover:bg-green-300 transition-all font-bold' onClick={()=>{toast.success("Order Placed")}}>Order Place</button>
            </div>
            

        </div>:<div className='text-center text-2xl text-green-400 font-semibold pt-8'>Empty Cart...</div>  
        }
        
          
      </div>
    </div>
  )
}

export default Home