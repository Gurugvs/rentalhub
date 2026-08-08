import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';
import PropertyForm from './PropertyForm';

export default function EditProperty() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/properties/${id}`).then(({ data }) => {
      const p = data.data;
      setForm({ ...p, facilities: (p.facilities || []).join(', ') });
    });
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries({ ...form, facilities: form.facilities.split(',').map((x) => x.trim()).filter(Boolean) }).forEach(([k, v]) => {
      if (!['_id', 'owner', 'images', 'createdAt', 'updatedAt', '__v'].includes(k)) data.append(k, v);
    });
    Array.from(images).forEach((img) => data.append('images', img));
    await api.put(`/properties/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
    toast.success('Property updated');
    navigate('/owner/properties');
  };

  if (!form) return <p>Loading...</p>;
  return <PropertyForm title='Edit Property' form={form} setForm={setForm} setImages={setImages} submit={submit} />;
}
