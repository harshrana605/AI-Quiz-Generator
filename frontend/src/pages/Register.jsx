// client/src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Button from '../components/Button';
import Input from '../components/Input';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '', password2: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.password2) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        username: formData.username,
        password: formData.password,
      });
      navigate('/login');
    } catch (err) {
      console.error('Registration error:', err.response?.data || err.message);
      setError(err.response?.data?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-4xl font-extrabold mb-8 text-center text-neon-blue drop-shadow-neon-sm shadow-neon-blue">Register</h2>
      <form onSubmit={handleSubmit}>
        <Input
          id="username"
          label="Username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          placeholder="Choose a username"
          required
        />
        <Input
          id="password"
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          required
        />
        <Input
          id="password2"
          label="Confirm Password"
          type="password"
          name="password2"
          value={formData.password2}
          onChange={handleChange}
          placeholder="Confirm your password"
          required
        />
        {error && <p className="text-neon-pink text-center mb-4">{error}</p>}
        <Button type="submit" disabled={loading} className="w-full mt-6 py-3">
          {loading ? 'Registering...' : 'Register'}
        </Button>
      </form>
      <p className="mt-8 text-center text-gray-400">
        Already have an account?{' '}
        <Link to="/login" className="text-neon-purple hover:underline font-semibold transition-colors duration-200">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;