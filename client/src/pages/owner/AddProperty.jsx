import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import { baseForm } from '../../utils/propertyForm';
import PropertyForm from './PropertyForm';

export default function AddProperty() {
  const [form, setForm] = useState(baseForm);
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries({ ...form, facilities: form.facilities.split(',').map((x) => x.trim()).filter(Boolean) }).forEach(([k, v]) => data.append(k, typeof v === 'object' ? JSON.stringify(v) : v));
    Array.from(images).forEach((img) => data.append('images', img));
    await api.post('/properties', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    toast.success('Property submitted for approval');
    navigate('/owner/properties');
  };

  return <PropertyForm title='Add Property' form={form} setForm={setForm} setImages={setImages} submit={submit} />;
}
