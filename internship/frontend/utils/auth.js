import Cookies from 'universal-cookie';
import Router from 'next/router';

const cookies = new Cookies();

// Check if the user is authenticated (token exists in cookies)
export const isAuthenticated = () => {
    const authToken = cookies.get('auth_token');
    return !!authToken;  // Returns true if token exists, false otherwise
};

// Log the user out (remove token from cookies)
// export const logout = () => {
//     cookies.remove('auth_token', { path: '/' });
//     Router.push('/login');  // Redirect to login page
// };
