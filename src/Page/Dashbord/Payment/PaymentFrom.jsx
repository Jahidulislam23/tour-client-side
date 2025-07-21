import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Loading from '../../../Components/Loading/Loading';
import UseAuth from '../../../Hooks/UseAuth';
import Swal from 'sweetalert2';

const PaymentFrom = () => {
    const {user} =UseAuth()
    const strip = useStripe();
    const elements = useElements();
    const [error, setError] = useState('')
    const {id} = useParams();
    const navigate = useNavigate()
    const axiosSecure = useAxiosSecure();
    const {isPending ,data:booking =[]} =useQuery({
        queryKey:['booking',id],
        queryFn:async()=>{
            const res = await axiosSecure.get(`/booking/${id}`);
            return res.data;
        }
    })
    if(isPending){
        return <Loading></Loading>
    }
    console.log(booking)
    const Taka = booking.price;
    const takaInCents = Taka;
    console.log(takaInCents)
    const handleSubmit= async(e)=>{
        e.preventDefault();
        if(!strip || !elements){
            return;
        }
        const card = elements.getElement(CardElement);
        if(!card){
            return;
        }
        const {error,paymentMethod} =await strip.createPaymentMethod({
            type:'card',
            card,
        })
        if(error){
            setError(error.message)
        }
        else{
            setError('');
            console.log('payment method',paymentMethod);
            //step-2: create payment
        const res =await axiosSecure.post('/create-payment-intent',{
            takaInCents,
            id,
        })
        const clientSecret = res.data.clientSecret;

        const result = await strip.confirmCardPayment(clientSecret,{
            payment_method:{
                card:elements.getElement(CardElement),
                billing_details:{
                    name:user.displayName,
                    email:user.email,
                },
            },
        })
        if(result.error){
            setError(result.error.message);
        } else{
            setError('');
            if(result.paymentIntent.status==='succeeded'){
                console.log('payment succeeded')
                console.log(result)
                // 4.
                const paymentData = {
                    id,
                    email:user?.email,
                    takaInCents,
                    price:result.paymentIntent.amount,
                    transactionId: result.paymentIntent.id,
                    paymentMethod:result.paymentIntent.payment_method_types
                }
                const paymentRes = await axiosSecure.post('/payments',paymentData);
                if(paymentRes.data.insertedId){
                    await Swal.fire({
                        icon:'success',
                        title:'payment successfully',
                        html:`<strong> transaction Id:</strong> <code>${result.paymentIntent.id}</code>`,
                        confirmButtonText:'go to my booking'
                    });
                    navigate('/dashboard/myBookingPage')
                }
            }
        }
        }
        
        
    }
    return (
        <div className='pt-10 px-10 py-10'>
            <form onSubmit={handleSubmit} className='space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-mx mx-auto '>
                <CardElement className='p-2 border rounded'>
                    
                </CardElement>
                <button
                    className='btn bg-red-400 hover:bg-green-500 w-full'
                     type='submit' disabled={!strip}>
                        pay ${Taka}
                    </button>
                    {
                        error && <p className='text-red-600'>{error}</p>
                    }
            </form>
        </div>
    );
};

export default PaymentFrom;