import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

import React from 'react';
import { auth } from '../firebase/firebase.config';

const googleProvider = new GoogleAuthProvider();

const Login = () => {
    const [user, setUser] = React.useState(null);
    const handleGoogleSignIn = () => {
    // console.log('Google Sign-In initiated');
     signInWithPopup(auth, googleProvider).then(result => {
        const user = result.user;
        setUser(user);
        console.log(user);
     })
        .catch(error => {
            console.error('Error signing in with Google:', error);
        });
}
const handleSignOut = () => {
   signOut(auth).then(() => {
}).catch(error => {
    console.error('Error signing out:', error);
});
   setUser(null);
}

    return (
        <div>
            <h1>Please Login</h1>
            {/* <button onClick={handleGoogleSignIn}>Sign in With Google</button>
            <button onClick={handleSignOut}>Sign Out</button> */}
      {
        user ? <button onClick={handleSignOut}>Sign Out</button> : <button onClick={handleGoogleSignIn}>Sign in With Google</button>
      }

       <div>
        <h3>{user ? `Welcome, ${user.displayName}` : 'Please sign in'}</h3>
       <h4>{user ? `Email: ${user.email}` : ''}</h4>
       <img src={user ? user.photoURL : ''} alt="" />
       </div>
        </div>
    );
};

export default Login;