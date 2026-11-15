import React from 'react';
import { useNavigate } from '../../lib/router';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

export const DessertHub = () => {
  const navigate = useNavigate();

  return (
    <div className="dessert-hub-page" style={{ minHeight: '100vh', background: '#FAF7F2', padding: '60px 24px' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px' }}>
          Crumb Studio
        </span>
        <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.8rem', color: '#561D2B', marginTop: '6px' }}>
          What would you love to bake?
        </h1>
        <p style={{ fontSize: '1.05rem', color: '#6B6162', maxWidth: '580px', margin: '12px auto 48px', lineHeight: '1.6' }}>
          Every dessert is an interactive work of art. Layer your favorite sponges, frostings, toppings, custom piped wishes, and present them on a luxury pedestal stand or tiered platter.
        </p>

        {/* The Two Main Dessert Selection Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* 1. Cake Studio Card */}
          <div
            onClick={() => navigate('/create/dessert/cake')}
            className="dessert-choice-card"
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1.5px solid rgba(184,89,110,0.18)',
              padding: '40px 32px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 12px 35px rgba(86,29,43,0.06)',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: '#FDF5F6',
                  color: '#561D2B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  margin: '0 auto 20px',
                  boxShadow: '0 8px 20px rgba(184,89,110,0.15)',
                }}
              >
                🎂
              </div>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B' }}>
                Bespoke Cake Maker
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#6B6162', lineHeight: '1.5', marginTop: '10px' }}>
                Create round, heart-shaped, bento, or tiered cakes. Choose sponge crumb, frosting coats, 12 fresh toppings, pipe custom icing messages, and add interactive birthday candles.
              </p>
            </div>

            <div style={{ marginTop: '28px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#561D2B',
                  color: '#FAF7F2',
                  padding: '12px 28px',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                }}
              >
                <span>Design a Cake</span>
                <ArrowRight size={16} />
              </span>
            </div>
          </div>

          {/* 2. Cupcake Studio Card */}
          <div
            onClick={() => navigate('/create/dessert/cupcake')}
            className="dessert-choice-card"
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1.5px solid rgba(184,89,110,0.18)',
              padding: '40px 32px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 12px 35px rgba(86,29,43,0.06)',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div
                style={{
                  width: '90px',
                  height: '90px',
                  borderRadius: '50%',
                  background: '#FDF5F6',
                  color: '#561D2B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  margin: '0 auto 20px',
                  boxShadow: '0 8px 20px rgba(184,89,110,0.15)',
                }}
              >
                🧁
              </div>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B' }}>
                Tiered Cupcake Stand
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#6B6162', lineHeight: '1.5', marginTop: '10px' }}>
                Bake a single treat on a pedestal or curate an artisanal tiered stand of 1, 3, 6, or 12 cupcakes. Customize swirl or rosette piping, liners, individual toppings, and sweet letter.
              </p>
            </div>

            <div style={{ marginTop: '28px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#561D2B',
                  color: '#FAF7F2',
                  padding: '12px 28px',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                }}
              >
                <span>Design Cupcake Stand</span>
                <ArrowRight size={16} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
