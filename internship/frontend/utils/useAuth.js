import { useEffect } from 'react';
import Router from 'next/router';
import Cookies from 'universal-cookie';

const useAuth = () => {
  useEffect(() => {
    const cookies = new Cookies();
    const token = cookies.get('auth_token');
    
    if (!token) {
      Router.push('/login');  // Redirect to login if not authenticated
    }
  });
};

export default useAuth;
