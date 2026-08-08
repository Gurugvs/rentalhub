export default function PropertyForm({ title, form, setForm, setImages, submit }) {
  const onChange = (key, value) => setForm({ ...form, [key]: value });
  return (
    <form className='card p-6 space-y-3' onSubmit={submit}>
      <h1 className='text-2xl font-bold'>{title}</h1>
      <div className='grid md:grid-cols-2 gap-3'>
        {['title', 'location', 'city', 'address', 'propertyType', 'area', 'rent', 'bedrooms', 'bathrooms', 'facilities'].map((field) => (
          <input key={field} className='border rounded-lg p-2' placeholder={field} value={form[field] ?? ''} onChange={(e) => onChange(field, e.target.value)} />
        ))}
        <select className='border rounded-lg p-2' value={form.furnishing} onChange={(e) => onChange('furnishing', e.target.value)}><option value='furnished'>Furnished</option><option value='semi-furnished'>Semi-furnished</option><option value='unfurnished'>Unfurnished</option></select>
        <select className='border rounded-lg p-2' value={form.availability} onChange={(e) => onChange('availability', e.target.value)}><option value='available'>Available</option><option value='unavailable'>Unavailable</option></select>
      </div>
      <textarea className='border rounded-lg p-2 w-full' rows='4' placeholder='description' value={form.description} onChange={(e) => onChange('description', e.target.value)} />
      <input type='file' multiple onChange={(e) => setImages(e.target.files)} />
      <label className='flex gap-2 items-center'><input type='checkbox' checked={form.parking} onChange={(e) => onChange('parking', e.target.checked)} /> Parking available</label>
      <button className='btn-primary'>Save Property</button>
    </form>
  );
}
