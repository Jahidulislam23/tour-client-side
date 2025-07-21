import React from 'react';
import UseAuth from './UseAuth';
import useAxiosSecure from './useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const useUserRole = () => {
    const {user,loading:authLoading}= UseAuth();
    const axiosSecure = useAxiosSecure()
    const{
        data: role = 'tourist',
        isLoading:roleLoading,
        refetch,
    } = useQuery({
        queryKey:['touristRole',user?.email],
        enabled:!authLoading && !!user?.email,
        queryFn:async ()=>{
            const res = await axiosSecure.get(`/users/${user.email}/role`);
            return res.data.role
        },
    })
    return {role,roleLoading:authLoading || roleLoading,refetch};
};

export default useUserRole;