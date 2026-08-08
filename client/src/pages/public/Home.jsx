import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className='space-y-10'>
      <section className='card p-8 bg-gradient-to-r from-blue-600 to-slate-900 text-white'>
        <h1 className='text-4xl font-bold mb-3'>Find your perfect rental home</h1>
        <p className='mb-6'>Search, compare and connect with trusted owners in minutes.</p>
        <Link className='btn bg-white text-blue-700' to='/properties'>Search Rentals</Link>
      </section>
      <section className='grid md:grid-cols-3 gap-4'>
        {['Why choose us', 'How it works', 'Featured locations'].map((x) => (
          <div key={x} className='card p-5'><h3 className='font-semibold'>{x}</h3><p className='text-sm text-slate-600 mt-2'>Professional rental platform for clients, owners and admins.</p></div>
        ))}
      </section>
    </div>
  );
}
