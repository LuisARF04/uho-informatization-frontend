import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    api.get('/health/').then((res) => setHealth(res.data));
  }, []);

  return (
    <div className='min-h-screen bg-slate-50 p-6'>
      <div className='mx-auto max-w-6xl rounded-2xl bg-white p-6 shadow'>
        <h1 className='text-2xl font-bold text-slate-900'>Sistema de Informatización UHO</h1>
        <p className='mt-2 text-slate-600'>Base institucional preparada para crecimiento modular.</p>
        <div className='mt-6 grid gap-4 md:grid-cols-3'>
          <div className='rounded-xl border p-4'>
            <h2 className='font-semibold'>Estado API</h2>
            <pre className='mt-2 text-sm'>{health ? JSON.stringify(health, null, 2) : 'Cargando...'}</pre>
          </div>
          <div className='rounded-xl border p-4'>
            <h2 className='font-semibold'>Módulos futuros</h2>
            <ul className='mt-2 list-disc pl-5 text-sm text-slate-700'>
              <li>Estudiantes</li>
              <li>Académico</li>
              <li>RR. HH.</li>
              <li>Mantenimiento</li>
              <li>Investigación</li>
            </ul>
          </div>
          <div className='rounded-xl border p-4'>
            <h2 className='font-semibold'>Arquitectura</h2>
            <p className='mt-2 text-sm text-slate-700'>Modular, contenedorizada y lista para RBAC, auditoría y analítica.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
