import React from 'react';

function AuthLayout(WrappedComponent: React.FC) {
  return function (props: any) {
    const user = localStorage.getItem('user');
    if (!user) {
      window.location.href = '/';
    }
    return <WrappedComponent {...props} />;
  };
}
export default AuthLayout;
