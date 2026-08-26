import React, { useEffect, useState } from 'react'
import { useAppcontext } from '../context/AppContext'
import { assets } from '../assets/assets'
import { toast } from 'react-hot-toast'

const MyOrders = () => {

    const { currency, axios } = useAppcontext()

    const [orders, setOrders] = useState([])

    const fetchOrders = async () => {

        try {

            const { data } = await axios.get('/api/order/user')

            if (data.success) {
                setOrders(data.orders)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <div className='mt-16 pb-16'>

            <div className='flex flex-col items-start mb-8'>

                <p className='text-2xl font-medium'>
                    My Orders
                </p>

                <div className='w-16 h-0.5 bg-primary rounded-full mt-2'></div>

            </div>

            {orders.length === 0 ? (

                <p className='text-gray-500'>
                    No orders found.
                </p>

            ) : (

                <div className='space-y-5'>

                    {orders.map((order, index) => (

                        <div
                            key={index}
                            className='border border-gray-300 rounded-lg p-5 max-w-4xl'
                        >

                            <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-5'>

                                {/* Order Items */}

                                <div className='flex items-start gap-4'>

                                    <img
                                        src={assets.box_icon}
                                        alt='box'
                                        className='w-12 h-12'
                                    />

                                    <div>

                                        {order.items.map((item, itemIndex) => (

                                            <p
                                                key={itemIndex}
                                                className='font-medium text-gray-800'
                                            >

                                                {item.product.name}

                                                <span className='text-primary'>
                                                    {' '}x {item.quantity}
                                                </span>

                                            </p>

                                        ))}

                                    </div>

                                </div>

                                {/* Address */}

                                <div className='text-sm text-gray-600'>

                                    <p className='font-medium text-gray-800'>
                                        {order.address.firstName}{' '}
                                        {order.address.lastName}
                                    </p>

                                    <p>
                                        {order.address.street},{' '}
                                        {order.address.city}
                                    </p>

                                    <p>
                                        {order.address.state},{' '}
                                        {order.address.zipcode},{' '}
                                        {order.address.country}
                                    </p>

                                    <p>
                                        {order.address.phone}
                                    </p>

                                </div>

                                {/* Amount */}

                                <p className='font-medium text-lg text-gray-800'>
                                    {currency}{order.amount}
                                </p>

                                {/* Payment Details */}

                                <div className='text-sm text-gray-600'>

                                    <p>
                                        Method: {order.paymentType}
                                    </p>

                                    <p>
                                        Date:{' '}
                                        {new Date(
                                            order.createdAt
                                        ).toLocaleDateString()}
                                    </p>

                                    <p>
                                        Payment:{' '}
                                        {order.isPaid
                                            ? 'Paid'
                                            : 'Pending'}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    )
}

export default MyOrders