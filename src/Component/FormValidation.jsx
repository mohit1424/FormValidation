import React, { useState } from 'react';

const FormValidate = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return regex.test(password);
  };

  const handleBlur = (field) => {
    if (field === 'email') {
      if (!validateEmail(email)) {
        setErrors((prev) => ({ ...prev, email: 'Invalid email address' }));
      } else {
        setErrors((prev) => ({ ...prev, email: '' }));
      }
    }

    if (field === 'password') {
      if (!validatePassword(password)) {
        setErrors((prev) => ({ ...prev, password: 'Password must be in correct format' }));
      } else {
        setErrors((prev) => ({ ...prev, password: '' }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let valid = true;

    if (!validateEmail(email)) {
      setErrors((prev) => ({ ...prev, email: 'Invalid email address' }));
      valid = false;
    }

    if (!validatePassword(password)) {
      setErrors((prev) => ({ ...prev, password: 'Password must be in correct format' }));
      valid = false;
    }

    if (valid) {
      localStorage.setItem('email',JSON.stringify(email))
      alert("Form submitted successfully");
      console.log('Form submitted successfully');
      
      setEmail('');
      setPassword('');
      setErrors({ email: '', password: '' }); // Clear errors as well
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{'backgroundColor':'pink', 'padding':'10px','margin':'10px'}}>
      <div>
        <label>Email:</label>
        <input className='bg-white' style={{'margin':'5px'}} type="email"  value={email}   onChange={(e) => setEmail(e.target.value)}  onBlur={() => handleBlur('email')}
        />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div>
      <div>
        <label>Password:</label>
        <input className='bg-white'  style={{'margin':'5px'}} type="password" value={password}  onChange={(e) => setPassword(e.target.value)}  onBlur={() => handleBlur('password')}
        />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div>
      <button className='rounded-l border-2 border-blue-500  border-solid p-2 bg-green-500' type="submit">Submit</button>
    </form>
  );
};

export default FormValidate;