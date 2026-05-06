/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, MoveRight } from 'lucide-react';

interface LlevarTraerConjugationProps {
  onStart: () => void;
}

export default function LlevarTraerConjugation({ onStart }: LlevarTraerConjugationProps) {
  const llevarForms = [
    { p: 'Yo', f: 'Llevo' }, 
    { p: 'Tú', f: 'Llevas' }, 
    { p: 'Usted', f: 'Lleva' },
    { p: 'Él/Ella', f: 'Lleva' },
    { p: 'Nosotros', f: 'Llevamos' }, 
    { p: 'Vosotros', f: 'Lleváis' }, 
    { p: 'Ustedes', f: 'Llevan' },
    { p: 'Ellos', f: 'Llevan' }
  ];

  const traerForms = [
    { p: 'Yo', f: 'Traigo' }, 
    { p: 'Tú', f: 'Traes' }, 
    { p: 'Usted', f: 'Trae' },
    { p: 'Él/Ella', f: 'Trae' },
    { p: 'Nosotros', f: 'Traemos' }, 
    { p: 'Vosotros', f: 'Traéis' }, 
    { p: 'Ustedes', f: 'Traen' },
    { p: 'Ellos', f: 'Traen' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter">
          ԽՈՆԱՐՀՈՒՄ
        </h2>
        <p className="text-arena-light text-xl font-medium">Llevar (տանել) vs Traer (բերել)</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Llevar */}
        <div className="stadium-card p-8 border-arena-cyan/30">
          <h3 className="text-3xl font-black text-arena-cyan mb-6 uppercase italic">LLEVAR</h3>
          <div className="space-y-3">
            {llevarForms.map((f, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-arena-light font-bold">{f.p}</span>
                <span className="text-2xl font-black text-white">{f.f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traer */}
        <div className="stadium-card p-8 border-arena-orange/30">
          <h3 className="text-3xl font-black text-arena-orange mb-6 uppercase italic">TRAER</h3>
          <div className="space-y-3">
            {traerForms.map((f, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-arena-light font-bold">{f.p}</span>
                <span className="text-2xl font-black text-white italic">{f.f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button onClick={onStart} className="btn-stadium btn-next flex items-center gap-4">
          ՍԿՍԵԼ ՄՐՑՈՒՅԹԸ <Play className="w-8 h-8 fill-current" />
        </button>
      </div>
    </div>
  );
}
