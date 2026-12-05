import media0 from "@/assets/photo-1595950653106-6c9ebd614d3a.jpg.asset.json";
import media1 from "@/assets/a1.png.asset.json";
import media2 from "@/assets/a2.png.asset.json";
import media3 from "@/assets/a1.png.asset.json";
import media4 from "@/assets/a1.png.asset.json";
import media5 from "@/assets/a2.png.asset.json";
import media6 from "@/assets/ad1.webp";
import media7 from "@/assets/ad2.webp";
import ugc1 from "@/assets/ugc1.webp";
import ugc2 from "@/assets/ugc2.webp";
import ugc3 from "@/assets/ugc3.webp";

import { Button } from "@/components/ui/button";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ArrowUpIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-green-4)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>;
const CheckIcon = () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-3)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>;

const Card1Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--growlio-surface-6) 0%, var(--growlio-surface-7) 50%, var(--growlio-surface-8) 100%)', overflow: 'hidden' }}>
    {/* Background decorative blobs */}

    {/* Content Container */}
    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
       {/* Top Row */}
       <div style={{ display: 'flex', gap: '15px', height: '55%' }}>
          {/* Audience Growth */}
          <div style={{ flex: 1.2, backgroundColor: 'var(--growlio-surface-3)', borderRadius: '16px', padding: '20px', boxShadow: '0 10px 30px var(--growlio-ink-6)', display: 'flex', flexDirection: 'column' }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--growlio-ink-7)', margin: '0 0 12px 0' }}>Audience Growth</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <h4 style={{ fontSize: '28px', fontWeight: 800, margin: 0, color: 'var(--growlio-ink-8)' }}>32.5K</h4>
              <div style={{ display: 'flex', alignItems: 'center', color: 'var(--growlio-green-5)', fontSize: '12px', fontWeight: 700 }}>
                <ArrowUpIcon /> 48%
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', alignItems: 'flex-end', height: '60px' }}>
              {[25, 35, 30, 45, 60, 80, 100].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, var(--growlio-pink-1), var(--growlio-coral-3))', borderRadius: '4px', opacity: i > 3 ? 1 : 0.6 }} />
              ))}
            </div>
          </div>
          {/* Content Calendar */}
          <div style={{ flex: 1, backgroundColor: 'var(--growlio-surface-3)', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px var(--growlio-ink-6)' }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--growlio-ink-7)', margin: '0 0 16px 0' }}>Content Calendar</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--growlio-blue-1)', marginBottom: '12px', fontWeight: 600 }}>
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <div style={{ width: '35%', height: '16px', backgroundColor: 'var(--growlio-pink-1)', borderRadius: '8px' }}></div>
              <div style={{ width: '20%', height: '16px', backgroundColor: 'var(--growlio-surface-11)', borderRadius: '8px' }}></div>
              <div style={{ width: '25%', height: '16px', backgroundColor: 'var(--growlio-surface-11)', borderRadius: '8px', position: 'relative' }}><div style={{ position: 'absolute', bottom: 2, left: 4, width: '60%', height: '4px', backgroundColor: 'var(--growlio-pink-1)', borderRadius: '2px' }}></div></div>
              <div style={{ width: '20%', height: '16px', backgroundColor: 'var(--growlio-surface-11)', borderRadius: '8px' }}></div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '25%', height: '16px', backgroundColor: 'var(--growlio-violet-1)', borderRadius: '8px' }}></div>
              <div style={{ width: '25%', height: '16px', backgroundColor: 'var(--growlio-surface-11)', borderRadius: '8px', position: 'relative' }}><div style={{ position: 'absolute', bottom: 2, right: 4, width: '60%', height: '4px', backgroundColor: 'var(--growlio-pink-1)', borderRadius: '2px' }}></div></div>
              <div style={{ width: '20%', height: '16px', backgroundColor: 'var(--growlio-surface-11)', borderRadius: '8px' }}></div>
              <div style={{ width: '30%', height: '16px', backgroundColor: 'var(--growlio-gold-1)', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="8" height="8" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
            </div>
          </div>
       </div>
       {/* Bottom Row */}
       <div style={{ display: 'flex', gap: '15px', height: '45%' }}>
          {/* Top Platforms */}
          <div style={{ flex: 1.2, backgroundColor: 'var(--growlio-surface-3)', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px var(--growlio-ink-6)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--growlio-ink-7)', margin: 0 }}>Top Platforms</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(45deg, var(--growlio-gold-2) 0%, var(--growlio-coral-4) 25%, var(--growlio-coral-5) 50%, var(--growlio-coral-6) 75%, var(--growlio-pink-2) 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-3)" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--growlio-blue-2)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--growlio-ink-3)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M21 8.7a8.5 8.5 0 01-2.4-.7 9.8 9.8 0 01-1.3-1V2h-3v14c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4a4 4 0 011.6.3V8.2a7.3 7.3 0 00-1.6-.2c-3.9 0-7 3.1-7 7s3.1 7 7 7c3.5 0 6.5-2.6 6.9-6v-6.5c1.6 1.4 3.6 2.3 5.8 2.3V8.7z"/></svg>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--growlio-blue-3)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
              </div>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--growlio-coral-7)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29.01 29.01 0 001 11.75a29.01 29.01 0 00.46 5.33 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29.01 29.01 0 00.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z"/></svg>
              </div>
            </div>
          </div>
          {/* Strategy Plan */}
          <div style={{ flex: 1, backgroundColor: 'var(--growlio-surface-3)', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px var(--growlio-ink-6)' }}>
            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--growlio-ink-7)', margin: '0 0 16px 0' }}>Strategy Plan</p>
            {['Audience Research', 'Competitor Analysis', 'Content Strategy', 'Growth Roadmap'].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--growlio-green-5)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <CheckIcon />
                </div>
                <span style={{ fontSize: '11px', color: 'var(--growlio-blue-4)', fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
       </div>
    </div>
  </div>
);

const Card2Design = () => (
  
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--growlio-surface-12) 0%, var(--growlio-surface-13) 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    {/* Background decorative blobs */}

    {/* Content Container */}
    <div style={{ display: 'flex', gap: '15px', alignItems: 'center', position: 'relative', zIndex: 10, transform: 'scale(0.95)' }}>
      {/* Facebook Mockup */}
      <div style={{ width: '135px', backgroundColor: 'var(--growlio-surface-3)', borderRadius: '14px', padding: '10px', boxShadow: '0 10px 30px var(--growlio-ink-1)', display: 'flex', flexDirection: 'column', height: '320px', position: 'relative' }}>

        {/* Floating FB Logo */}
        <div style={{ position: 'absolute', top: '-12px', left: '-12px', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--growlio-blue-2)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px var(--growlio-blue-5)' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', marginTop: '6px' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-14)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--growlio-blue-6)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '10px', fontWeight: 700, margin: 0, color: 'var(--growlio-ink-7)' }}>Your Brand</p>
            <p style={{ fontSize: '8px', color: 'var(--growlio-blue-1)', margin: 0 }}>Sponsored</p>
          </div>
        </div>

        {/* Image */}
        <div style={{ flex: 1, backgroundColor: 'var(--growlio-violet-6)', borderRadius: '6px', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
          <img src={media6} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Paid social ad 1" />
        </div>

        {/* Button */}
        <Button variant="template" size="template" style={{ backgroundColor: 'var(--growlio-blue-2)', color: 'var(--growlio-surface-3)', border: 'none', borderRadius: '6px', padding: '6px', fontSize: '10px', fontWeight: 700, width: '100%', cursor: 'pointer' }}>Shop Now</Button>
      </div>

      {/* Instagram Mockup (overlaps) */}
      <div style={{ width: '155px', backgroundColor: 'var(--growlio-surface-3)', borderRadius: '14px', padding: '10px', boxShadow: '0 20px 40px var(--growlio-ink-9)', display: 'flex', flexDirection: 'column', height: '360px', transform: 'translateY(-10px)', zIndex: 2, position: 'relative' }}>

        {/* Floating Insta Logo */}
        <div style={{ position: 'absolute', top: '-14px', left: '-14px', width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--growlio-gold-2) 0%, var(--growlio-coral-4) 25%, var(--growlio-coral-5) 50%, var(--growlio-coral-6) 75%, var(--growlio-pink-2) 100%)', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 4px 10px var(--growlio-coral-8)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-3)" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
        </div>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', marginTop: '8px' }}>
          <div style={{ width: '22px', height: '22px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-14)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--growlio-blue-6)"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          </div>
          <div>
            <p style={{ fontSize: '11px', fontWeight: 700, margin: 0, color: 'var(--growlio-ink-7)' }}>Your Brand</p>
            <p style={{ fontSize: '9px', color: 'var(--growlio-blue-1)', margin: 0 }}>Sponsored</p>
          </div>
        </div>

        {/* Image */}
        <div style={{ flex: 1, backgroundColor: 'var(--growlio-surface-15)', borderRadius: '6px', marginBottom: '10px', overflow: 'hidden', position: 'relative' }}>
          <img src={media7} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Paid social ad 2" />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '32px', height: '32px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--growlio-ink-10)', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M5 3l14 9-14 9V3z"/></svg>
          </div>
        </div>

        {/* Button */}
        <Button variant="template" size="template" style={{ backgroundColor: 'var(--growlio-surface-11)', color: 'var(--growlio-ink-7)', border: 'none', borderRadius: '6px', padding: '6px', fontSize: '10px', fontWeight: 700, width: '100%', cursor: 'pointer' }}>Learn More</Button>
      </div>

      {/* Stats Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '130px' }}>
        <div style={{ backgroundColor: 'var(--growlio-surface-3)', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px var(--growlio-ink-1)' }}>
          <p style={{ fontSize: '10px', color: 'var(--growlio-blue-1)', margin: '0 0 4px 0', fontWeight: 600 }}>ROAS</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: 'var(--growlio-ink-8)' }}>4.8x</h4>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-green-5)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--growlio-surface-3)', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px var(--growlio-ink-1)' }}>
          <p style={{ fontSize: '10px', color: 'var(--growlio-blue-1)', margin: '0 0 4px 0', fontWeight: 600 }}>Conversions</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: 'var(--growlio-ink-8)' }}>1,240</h4>
            <span style={{ color: 'var(--growlio-green-5)', fontSize: '10px', fontWeight: 700 }}>↑ 62%</span>
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--growlio-surface-3)', borderRadius: '12px', padding: '12px', boxShadow: '0 10px 30px var(--growlio-ink-1)' }}>
          <p style={{ fontSize: '10px', color: 'var(--growlio-blue-1)', margin: '0 0 4px 0', fontWeight: 600 }}>CTR</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 800, margin: 0, color: 'var(--growlio-ink-8)' }}>3.6%</h4>
                        <span style={{ color: 'var(--growlio-green-5)', fontSize: '10px', fontWeight: 700 }}>↑ 28%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);


const LazyChatDesign = () => (
  <div
    style={{
      width: '100%',
      height: '100%',
      minHeight: 0,
      padding: '14px',
      boxSizing: 'border-box',
      background: 'linear-gradient(135deg, #F8EAF4, #EDE3F3)',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      overflow: 'hidden',
    }}
  >
    {/* Top heading */}
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <p style={{ margin: 0, fontSize: '13px', fontWeight: 800, color: '#263238' }}>
          LazyChat AI
        </p>
        <p style={{ margin: '3px 0 0', fontSize: '9px', color: '#667085' }}>
          Your 24/7 Customer Assistant
        </p>
      </div>

      <div
        style={{
          background: '#DDF7EB',
          color: '#16845D',
          borderRadius: '20px',
          padding: '6px 9px',
          fontSize: '9px',
          fontWeight: 800,
        }}
      >
        ● ONLINE
      </div>
    </div>

    {/* Main content */}
    <div
      style={{
        display: 'flex',
        flex: 1,
        minHeight: 0,
        gap: '10px',
      }}
    >
      {/* Image area */}
      <div
        style={{
          flex: 1.1,
          minWidth: 0,
          background: '#FFFFFF',
          borderRadius: '13px',
          padding: '10px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <img
            src="/assets/lazychat.png"
            alt="LazyChat AI automation assistant"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
            }}
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            background: '#F0E8F5',
            color: '#68458A',
            borderRadius: '7px',
            padding: '7px 4px',
            fontSize: '9px',
            fontWeight: 800,
          }}
        >
          NEVER MISS A CUSTOMER
        </div>
      </div>

      {/* Feature list */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          background: '#FFFFFF',
          borderRadius: '13px',
          padding: '11px',
          overflow: 'hidden',
        }}
      >
        <p
          style={{
            margin: '0 0 12px',
            fontSize: '11px',
            fontWeight: 800,
            color: '#263238',
          }}
        >
          What LazyChat Does
        </p>

        {[
          '24/7 Instant Replies',
          'Answers Customer FAQs',
          'Captures New Leads',
          'Automates Follow-ups',
          'Human Support Handoff',
        ].map((item) => (
          <div
            key={item}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '12px',
            }}
          >
            <span
              style={{
                width: '15px',
                height: '15px',
                flexShrink: 0,
                borderRadius: '50%',
                background: '#20A889',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 800,
              }}
            >
              ✓
            </span>

            <span
              style={{
                fontSize: '9px',
                fontWeight: 600,
                color: '#344054',
                lineHeight: 1.3,
              }}
            >
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>

    {/* Social media icons - keep all five */}
    <div
      style={{
        background: '#FFFFFF',
        borderRadius: '11px',
        padding: '9px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '13px',
      }}
    >
      {[
        { name: 'Instagram', color: '#D94685', icon: '◎' },
        { name: 'Facebook', color: '#1877F2', icon: 'f' },
        { name: 'TikTok', color: '#111111', icon: '♪' },
        { name: 'LinkedIn', color: '#0A66C2', icon: 'in' },
        { name: 'YouTube', color: '#FF0000', icon: '▶' },
      ].map((social) => (
        <div
          key={social.name}
          title={social.name}
          style={{
            width: '27px',
            height: '27px',
            borderRadius: '8px',
            background: social.color,
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: social.name === 'LinkedIn' ? '11px' : '15px',
            fontWeight: 900,
          }}
        >
          {social.icon}
        </div>
      ))}
    </div>
  </div>
);


const Card3Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--growlio-surface-6) 0%, var(--growlio-surface-8) 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    {/* Background decorative blobs */}

    {/* Center Phone Mockup */}
    <div style={{ width: '180px', height: '360px', backgroundColor: 'var(--growlio-surface-3)', borderRadius: '24px', padding: '10px', boxShadow: '0 20px 40px var(--growlio-ink-9)', display: 'flex', flexDirection: 'column', zIndex: 10, position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '0 4px' }}>
        <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-11)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
           <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--growlio-coral-11)' }} />
        </div>
        <div style={{ display: 'flex', gap: '2px' }}>
          <div style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--growlio-neutral-2)' }} />
          <div style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--growlio-neutral-2)' }} />
          <div style={{ width: '3px', height: '3px', borderRadius: '50%', backgroundColor: 'var(--growlio-neutral-2)' }} />
        </div>
      </div>
      <div style={{ flex: 1, backgroundColor: 'var(--growlio-surface-15)', borderRadius: '12px', position: 'relative', overflow: 'hidden', marginBottom: '10px' }}>
        <img src="/assets/one.png" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="center content" />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '36px', height: '36px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--growlio-ink-10)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M5 3l14 9-14 9V3z"/></svg>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px 4px 4px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-coral-12)" stroke="var(--growlio-coral-12)"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-blue-1)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-blue-1)" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        </div>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-blue-1)" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
      </div>
    </div>

    {/* Left Polaroid */}
    <div style={{ position: 'absolute', left: '30px', top: '40px', width: '130px', height: '170px', backgroundColor: 'var(--growlio-surface-3)', padding: '8px', paddingBottom: '24px', borderRadius: '8px', boxShadow: '0 10px 30px var(--growlio-ink-2)', transform: 'rotate(-8deg)', zIndex: 5 }}>
      <img src="/assets/two.png" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} alt="polaroid left" />
    </div>

    {/* Right Polaroid */}
    <div style={{ position: 'absolute', right: '30px', top: '50px', width: '130px', height: '170px', backgroundColor: 'var(--growlio-surface-3)', padding: '8px', paddingBottom: '24px', borderRadius: '8px', boxShadow: '0 10px 30px var(--growlio-ink-2)', transform: 'rotate(8deg)', zIndex: 5 }}>
      <img src="/assets/three.png" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }} alt="polaroid right" />
    </div>

    {/* Red Like Bubble */}
    <div style={{ position: 'absolute', left: '20px', top: '160px', backgroundColor: 'var(--growlio-coral-13)', color: 'var(--growlio-surface-3)', padding: '8px 12px', borderRadius: '16px', borderBottomLeftRadius: '4px', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '13px', zIndex: 12, boxShadow: '0 8px 20px var(--growlio-coral-14)' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      2.4K
    </div>

    {/* Bottom Left Toolbar Pill */}
    <div style={{ position: 'absolute', left: '20px', bottom: '40px', backgroundColor: 'var(--growlio-surface-3)', padding: '10px 16px', borderRadius: '24px', display: 'flex', gap: '12px', zIndex: 12, boxShadow: '0 10px 30px var(--growlio-ink-1)' }}>
      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-16)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-blue-7)" strokeWidth="2.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
      </div>
      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-11)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'var(--growlio-ink-7)', fontWeight: 700, fontSize: '12px' }}>Aa</div>
      <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--growlio-surface-17)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-coral-15)" strokeWidth="2.5"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/></svg>
      </div>
    </div>

    {/* Top Right New Post Pill */}
    <div style={{ position: 'absolute', right: '15px', top: '25px', backgroundColor: 'var(--growlio-surface-3)', padding: '8px 16px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 12, boxShadow: '0 10px 30px var(--growlio-ink-1)' }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-coral-12)" strokeWidth="2.5"><path d="M12 2v20M2 12h20M7.05 7.05l9.9 9.9M16.95 7.05l-9.9 9.9"/></svg>
      <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--growlio-ink-7)' }}>New Post</span>
    </div>

    {/* Bottom Right Engagement Card */}
    <div style={{ position: 'absolute', right: '15px', bottom: '30px', backgroundColor: 'var(--growlio-surface-3)', padding: '16px', borderRadius: '16px', width: '140px', zIndex: 12, boxShadow: '0 15px 35px var(--growlio-ink-2)' }}>
      <p style={{ fontSize: '11px', color: 'var(--growlio-blue-1)', margin: '0 0 4px 0', fontWeight: 600 }}>Engagement</p>
      <h4 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 12px 0', color: 'var(--growlio-ink-8)' }}>+186%</h4>
      <div style={{ display: 'flex', gap: '6px', alignItems: 'flex-end', height: '40px' }}>
        {[20, 30, 45, 60, 80, 100].map((h, i) => (
          <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, var(--growlio-pink-1), var(--growlio-coral-3))', borderRadius: '4px' }} />
        ))}
      </div>
    </div>

  </div>
);

const Card4Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--growlio-surface-18) 0%, var(--growlio-surface-19) 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    {/* Background decorative blobs */}

    {/* Left Video Mockup */}
    <div style={{ position: 'absolute', left: '20px', top: '70px', width: '140px', height: '280px', backgroundColor: 'var(--growlio-surface-3)', padding: '6px', borderRadius: '16px', boxShadow: '0 15px 35px var(--growlio-ink-2)', transform: 'rotate(-5deg)', zIndex: 5 }}>
      <img src={ugc1} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} alt="left video" />
    </div>

    {/* Green Squiggly Line (above left video) */}
    <svg style={{ position: 'absolute', left: '50px', top: '35px', zIndex: 12, transform: 'rotate(-10deg)' }} width="60" height="30" viewBox="0 0 60 30" fill="none" stroke="var(--growlio-green-4)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 25 Q 15 5 25 15 T 45 5" />
    </svg>

    {/* Bottom Left Views Pill */}
    <div style={{ position: 'absolute', left: '15px', bottom: '80px', backgroundColor: 'var(--growlio-surface-3)', padding: '12px 16px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 12, boxShadow: '0 15px 35px var(--growlio-ink-9)' }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-ink-8)" strokeWidth="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      <div>
        <h4 style={{ fontSize: '15px', fontWeight: 800, margin: 0, color: 'var(--growlio-ink-8)' }}>1.2M</h4>
        <p style={{ fontSize: '10px', color: 'var(--growlio-blue-1)', margin: 0, fontWeight: 700 }}>Views</p>
      </div>
    </div>

    {/* Center iPhone Mockup */}
    <div style={{ width: '190px', height: '390px', backgroundColor: 'var(--growlio-ink-7)', borderRadius: '32px', padding: '8px', boxShadow: '0 25px 50px var(--growlio-ink-11)', display: 'flex', flexDirection: 'column', zIndex: 10, position: 'relative', border: '2px solid var(--growlio-blue-4)' }}>

      {/* iPhone Notch */}
      <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', width: '80px', height: '18px', backgroundColor: 'var(--growlio-ink-7)', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px', zIndex: 20 }}></div>

      <div style={{ flex: 1, backgroundColor: 'var(--growlio-surface-15)', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
        <img src={ugc2} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="center content" />

        {/* Play Button */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '44px', height: '44px', borderRadius: '50%', border: '2px solid white', backgroundColor: 'var(--growlio-ink-10)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--growlio-surface-3)"><path d="M5 3l14 9-14 9V3z"/></svg>
        </div>

        {/* Top Status Bar Content */}
        <div style={{ position: 'absolute', top: '8px', left: '16px', color: 'var(--growlio-surface-3)', fontSize: '9px', fontWeight: 600 }}>4:20</div>
        <div style={{ position: 'absolute', top: '8px', right: '16px', display: 'flex', gap: '4px' }}>
          <div style={{ width: '12px', height: '6px', backgroundColor: 'var(--growlio-surface-3)', borderRadius: '2px' }}></div>
        </div>

        {/* Video Controls Overlay */}
        <div style={{ position: 'absolute', bottom: '15px', left: '15px', right: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--growlio-surface-3)', fontSize: '9px', fontWeight: 700, marginBottom: '6px' }}>
            <span>▶ 0:00 / 0:28</span>
            <div style={{ display: 'flex', gap: '8px' }}>
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-3)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
               <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-3)" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
            </div>
          </div>
          <div style={{ width: '100%', height: '3px', backgroundColor: 'var(--growlio-surface-20)', borderRadius: '2px' }}>
            <div style={{ width: '30%', height: '100%', backgroundColor: 'var(--growlio-surface-3)', borderRadius: '2px' }}></div>
          </div>
        </div>
      </div>
    </div>

    {/* Right Stats Card */}
    <div style={{ position: 'absolute', right: '25px', top: '30px', backgroundColor: 'var(--growlio-surface-3)', padding: '16px 20px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 12, boxShadow: '0 15px 35px var(--growlio-ink-12)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-coral-12)" stroke="var(--growlio-coral-12)"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--growlio-blue-4)' }}>86K</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-ink-8)"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--growlio-blue-4)' }}>2.1K</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--growlio-ink-8)"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--growlio-blue-4)' }}>4.3K</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-ink-8)" strokeWidth="2.5"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>
        <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--growlio-blue-4)' }}>1.1K</span>
      </div>
    </div>

    {/* Bottom Right Photo */}
    <div style={{ position: 'absolute', right: '20px', bottom: '40px', width: '140px', height: '140px', backgroundColor: 'var(--growlio-surface-3)', padding: '6px', borderRadius: '16px', boxShadow: '0 15px 35px var(--growlio-ink-2)', zIndex: 5 }}>
      <img src={ugc3} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} alt="right photo" />
    </div>

  </div>
);
const Services = () => {


const WebsiteGrowthDesign = () => (
  <div
    className="website-growth-design"
    style={{
      width: '100%',
      height: '100%',
      minHeight: 0,
      boxSizing: 'border-box',
      padding: '24px 16px',
      background: '#84C8E8',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: '18px',
      overflow: 'hidden',
      position: 'relative',
    }}
  >
    <style>
      {`
        @media (min-width: 769px) {
          .website-growth-design {
            zoom: 1.25;
          }
        }

        @media (max-width: 768px) {
          .website-growth-design {
            zoom: 1;
          }

          .website-growth-design .website-growth-badge {
            display: none !important;
          }
        }
      `}
    </style>

    {/* Website growth icon and label */}
    <div
      className="website-growth-badge"
      style={{
        position: 'absolute',
        top: '14px',
        right: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        background: '#FFFFFF',
        color: '#034E47',
        borderRadius: '30px',
        padding: '8px 12px',
        fontSize: '10px',
        fontWeight: 800,
        boxShadow: '0 4px 12px rgba(3,78,71,0.10)',
      }}
    >
      <span style={{ fontSize: '15px' }}>↗</span>
      WEBSITE GROWTH
    </div>

    {/* Three website previews */}
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '9px',
        width: '100%',
        marginTop: '22px',
      }}
    >
      {/* 1. E-commerce website */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: '190px',
          background: '#FFFFFF',
          borderRadius: '10px',
          padding: '8px',
          boxSizing: 'border-box',
          boxShadow: '0 8px 18px rgba(3,78,71,0.13)',
          transform: 'rotate(-2deg)',
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ fontSize: '8px', fontWeight: 900, color: '#034E47' }}>SHOPIFY</div>
          <div style={{ fontSize: '9px', color: '#034E47' }}>🛒</div>
        </div>

        <div
          style={{
            height: '57px',
            background: '#E9F2EA',
            borderRadius: '5px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '19px',
          }}
        >
          👟
        </div>

        <div style={{ fontSize: '9px', fontWeight: 800, color: '#173C35', marginTop: '7px' }}>
          New Collection
        </div>

        <div style={{ fontSize: '7px', color: '#82918B', marginTop: '3px' }}>
          Discover our latest products
        </div>

        <div style={{ display: 'flex', gap: '5px', marginTop: '8px' }}>
          <div style={{ flex: 1, height: '27px', background: '#F0E6D8', borderRadius: '4px' }} />
          <div style={{ flex: 1, height: '27px', background: '#E3EDF7', borderRadius: '4px' }} />
        </div>

        <div
          style={{
            marginTop: '7px',
            background: '#034E47',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '6px 2px',
            borderRadius: '4px',
            fontSize: '7px',
            fontWeight: 800,
          }}
        >
          SHOP NOW
        </div>
      </div>

      {/* 2. Business website */}
      <div
        style={{
          flex: 1.15,
          minWidth: 0,
          height: '215px',
          background: '#FFFFFF',
          borderRadius: '10px',
          padding: '9px',
          boxSizing: 'border-box',
          boxShadow: '0 12px 24px rgba(3,78,71,0.18)',
          zIndex: 2,
          overflow: 'hidden',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ fontSize: '8px', fontWeight: 900, color: '#034E47' }}>YOUR BRAND</div>

          <div style={{ display: 'flex', gap: '3px' }}>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#034E47' }} />
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#034E47' }} />
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#034E47' }} />
          </div>
        </div>

        <div
          style={{
            height: '75px',
            borderRadius: '5px',
            background: 'linear-gradient(135deg, #034E47, #397F72)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#FFFFFF',
            textAlign: 'center',
            padding: '5px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 900, lineHeight: 1.2 }}>
            GROW YOUR
            <br />
            BUSINESS
          </div>

          <div style={{ fontSize: '6px', marginTop: '5px', opacity: 0.85 }}>
            Professional digital solutions
          </div>
        </div>

        <div style={{ height: '6px', width: '90%', background: '#DCE8E4', borderRadius: '5px', marginTop: '10px' }} />
        <div style={{ height: '6px', width: '65%', background: '#E9EFED', borderRadius: '5px', marginTop: '5px' }} />

        <div
          style={{
            marginTop: '10px',
            background: '#034E47',
            color: '#FFFFFF',
            borderRadius: '4px',
            padding: '7px',
            textAlign: 'center',
            fontSize: '7px',
            fontWeight: 800,
          }}
        >
          GET STARTED
        </div>
      </div>

      {/* 3. Landing page */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          height: '190px',
          background: '#FFFFFF',
          borderRadius: '10px',
          padding: '8px',
          boxSizing: 'border-box',
          boxShadow: '0 8px 18px rgba(3,78,71,0.13)',
          transform: 'rotate(2deg)',
          overflow: 'hidden',
        }}
      >
        <div style={{ fontSize: '8px', fontWeight: 900, color: '#A45B35', marginBottom: '8px' }}>
          LAUNCH YOUR IDEA
        </div>

        <div
          style={{
            height: '65px',
            borderRadius: '5px',
            background: '#F6E9DB',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '5px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontSize: '11px', fontWeight: 900, color: '#75472F' }}>
            MAKE IT
            <br />
            HAPPEN.
          </div>

          <div style={{ fontSize: '6px', color: '#9A725A', marginTop: '3px' }}>
            Turn visitors into customers
          </div>
        </div>

        <div style={{ height: '6px', width: '85%', background: '#E8E2DC', borderRadius: '5px', marginTop: '9px' }} />
        <div style={{ height: '6px', width: '60%', background: '#EFEAE5', borderRadius: '5px', marginTop: '5px' }} />

        <div
          style={{
            marginTop: '10px',
            background: '#C77A43',
            color: '#FFFFFF',
            borderRadius: '4px',
            padding: '7px 3px',
            textAlign: 'center',
            fontSize: '7px',
            fontWeight: 800,
          }}
        >
          GET YOUR OFFER
        </div>
      </div>
    </div>

    {/* Website type labels */}
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '7px',
        flexWrap: 'wrap',
      }}
    >
      {['E-commerce', 'Business Websites', 'Landing Pages'].map((label) => (
        <div
          key={label}
          style={{
            background: 'rgba(255,255,255,0.90)',
            color: '#034E47',
            borderRadius: '20px',
            padding: '6px 9px',
            fontSize: '8px',
            fontWeight: 800,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </div>
      ))}
    </div>
  </div>
);


  const [scale, setScale] = useState(1);
  const targetRef = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        let scaleX = screenWidth / 1600;
        let scaleY = screenHeight / 946; 
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Cards enter one after another across the six-card scroll section.
  const y1 = 0;
  const y2 = useTransform(scrollYProgress, [0, 0.2], [1200, 20]);
  const y3 = useTransform(scrollYProgress, [0.2, 0.4], [1200, 40]);
  const y4 = useTransform(scrollYProgress, [0.4, 0.6], [1200, 60]);
  const y5 = useTransform(scrollYProgress, [0.6, 0.8], [1200, 80]);
  const y6 = useTransform(scrollYProgress, [0.8, 1], [1200, 100]);

  const cardYs = [y1, y2, y3, y4, y5, y6];

  const cards = [
    {
      bgColor: 'var(--growlio-coral-16)',
      badgeBg: 'var(--growlio-coral-17)',
      title: 'Social Media Strategy',
      desc: 'Build a clear social media strategy that puts your brand in front of the right audience. We combine audience insights.',
      badges: ['Social Media Strategy', 'Audience Research', 'Content Planning', 'Brand Positioning'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 2l4 4-4 4" />
        </svg>
      ),
      rightSide: <Card1Design />
    },
    {
      bgColor: 'var(--growlio-violet-7)',
      badgeBg: 'var(--growlio-violet-8)',
      title: 'Paid Social Ads',
      desc: 'Reach the right people with targeted social campaigns designed to increase visibility, engagement, leads, and conversions.',
      badges: ['Facebook Ads', 'Instagram Ads', 'Meta Ads', 'Campaign Optimization'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      rightSide: <Card2Design />
    },
    {
      bgColor: 'var(--growlio-pink-5)',
      badgeBg: 'var(--growlio-pink-6)',
      title: 'Content Creation',
      desc: 'Create scroll-stopping content that captures attention, communicates your brand story, and keeps your audience engaged.',
      badges: ['Creative Design', 'Social Media Posts', 'Brand Content'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      ),
      rightSide: <Card3Design />
    },
    {
      bgColor: 'var(--growlio-green-10)',
      badgeBg: 'var(--growlio-green-11)',
      title: 'UGC & Video Content',
      desc: 'Turn real stories and engaging videos into authentic content that builds trust and makes your brand more relatable.',
     badges: ['UGC Videos', 'Instagram Reels', 'TikTok Videos', 'Video Content'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      ),
      rightSide: <Card4Design />
    },
    {
      bgColor: '#3194D9',
      badgeBg: 'var(--growlio-blue-3)',
      title: 'Landing Page & Website Development',
      desc: 'Build a professional, responsive website or landing page that presents your business clearly and helps turn visitors into customers.',
     badges: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Responsive Design'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4M2 7h20" />
        </svg>
      ),
      rightSide: <WebsiteGrowthDesign />
    },
    {
bgColor: '#9C4A36',
badgeBg: '#843D2D',
      title: 'AI Automation & Business Growth',
      desc: 'Make everyday business tasks easier with AI chatbots, automated customer support, lead capture, and smarter workflows.',
     badges: ['AI Chatbots', 'WhatsApp Automation', 'Lead Capture', 'Workflow Automation'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--growlio-surface-21)" strokeWidth="1.5">
          <rect x="4" y="7" width="16" height="13" rx="2" />
          <path d="M9 7V4h6v3M9 13h.01M15 13h.01M9 17h6M12 1v3" />
        </svg>
      ),
     rightSide: <LazyChatDesign />
    }
  ];

  if (isMobile) {
    return (
      <div ref={targetRef} style={{ width: '100%', backgroundColor: 'var(--growlio-surface-1)', padding: '60px 20px', boxSizing: 'border-box' }}>
        {/* Header Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '60px' }}>
          <div style={styles['pillRow']}>
            <div style={styles['pillSquare']}></div>
            <span style={styles['pillText']}>Our Services</span>
          </div>
          <motion.h2 
            style={{ ...styles['mainTitle'], width: '100%', fontSize: '36px', lineHeight: '42px', color: '#24201D' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"Digital Marketing & Growth Services".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h2>
          <motion.p style={{ ...styles['subTitle'], width: '100%', textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            AdNest helps businesses in Bangladesh and worldwide grow through strategic digital marketing, professional website development, creative content, and AI-powered automation.
          </motion.p>
        </div>

        {/* Cards Section Stacked */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              style={{ 
                backgroundColor: card.bgColor,
                borderRadius: '32px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                color: 'var(--growlio-surface-3)',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '60px', height: '60px' }}>
                {card.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <motion.h3 
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '28px', margin: 0, lineHeight: '32px' }}
                                    variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {}
                  }}
                >
                  {card.title.split(" ").map((word, i, arr) => (
                    <React.Fragment key={i}>
                      <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                        <motion.span
                          variants={{
                            hidden: { y: '100%', opacity: 0 },
                            visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                      {i < arr.length - 1 && ' '}
                    </React.Fragment>
                  ))}
                </motion.h3>
                <motion.p 
                  style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '15px', lineHeight: '140%', margin: 0, opacity: 0.9 }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {card.desc}
                </motion.p>
                <motion.div 
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {card.badges.map(badge => (
                    <div key={badge} style={{ ...styles['badge'], backgroundColor: card.badgeBg }}>
                      {badge}
                    </div>
                  ))}
                </motion.div>
              </div>
              <div style={{ width: '100%', height: '300px', borderRadius: '16px', overflow: 'hidden' }}>
                {card.rightSide ? card.rightSide : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={targetRef} style={styles['scrollTrack']}>
      <div style={styles['stickyWindow']}>
        <div style={{ ...styles['container'], transform: `scale(${scale})` }}>

          {/* Header Section */}
          <div style={styles['headerFrame']}>

            <div style={styles['titleGroup']}>
              <motion.h2 
                style={styles['mainTitle']}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05 } },
                  hidden: {}
                }}
              >
                {"Digital Marketing & Business Growth Services".split(" ").map((word, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                      <motion.span
                        variants={{
                          hidden: { y: '100%', opacity: 0 },
                          visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {i < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </motion.h2>
              <motion.p style={styles['subTitle']}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
               AdNest helps businesses in Bangladesh and worldwide grow through strategic digital marketing, professional website development, creative content, and AI-powered automation.
              </motion.p>
            </div>
          </div>

          {/* Cards Section */}
          <div style={styles['cardsContainer']}>
            {cards.map((card, idx) => (
              <motion.div 
                key={idx} 
                style={{ 
                  ...styles['card'], 
                  backgroundColor: card.bgColor,
                  y: cardYs[idx] ?? 0,
                  zIndex: idx + 1
                }}
              >
                <div style={styles['cardIcon']}>
                  {card.icon}
                </div>
                <div style={{
  ...styles['cardContent'],
  ...(idx >= 4 ? { top: '195px' } : {})
}}>
                  <div style={styles['cardTextGroup']}>
                    <motion.h3 
                      style={styles['cardTitle']}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.5 }}
                      variants={{
                        visible: { transition: { staggerChildren: 0.05 } },
                        hidden: {}
                      }}
                    >
                      {card.title.split(" ").map((word, i, arr) => (
                        <React.Fragment key={i}>
                          <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                            <motion.span
                              variants={{
                                hidden: { y: '100%', opacity: 0 },
                                visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                              }}
                            >
                              {word}
                            </motion.span>
                          </span>
                          {i < arr.length - 1 && ' '}
                        </React.Fragment>
                      ))}
                    </motion.h3>
                    <motion.p 
                      style={styles['cardDesc']}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      {card.desc}
                    </motion.p>
                  </div>
                  <motion.div 
                    style={styles['badgesRow']}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    {card.badges.map(badge => (
                      <div key={badge} style={{ ...styles['badge'], backgroundColor: card.badgeBg }}>
                        {badge}
                      </div>
                    ))}
                  </motion.div>
                </div>
                <div style={{...styles['cardImage'], overflow: 'hidden'}}>
                    {card.rightSide ? card.rightSide : null}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

const styles = {
  scrollTrack: {
    width: '100%',
    height: '600vh',
    backgroundColor: 'var(--growlio-surface-1)',
    position: 'relative',
  },
  stickyWindow: {
    position: 'sticky',
    top: 0,
        width: '100%',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center', // Changed from flex-start to center
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '946px', // Updated to ensure bottom padding (946 - 866 = 80px) equals top padding (80px)
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0, 
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    position: 'absolute',
    width: '844px',
    height: '252px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '80px',
  },
  pillRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '5px',
    width: '112px',
    height: '24px',
  },
  pillSquare: {
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--growlio-green-10)',
    borderRadius: '2px',
  },
  pillText: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '24px',
    textAlign: 'center',
    textTransform: 'capitalize',
    color: 'var(--growlio-ink-3)',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '844px',
    height: '208px',
  },
  mainTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '70px',
    lineHeight: '70px',
    textAlign: 'center',
    letterSpacing: 0,
    color: 'var(--growlio-green-10)',
    margin: 0,
    width: '788px',
  },
  subTitle: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    textTransform: 'capitalize',
    color: 'var(--growlio-green-10)',
    margin: 0,
    width: '648px',
  },
  cardsContainer: {
    position: 'absolute',
    width: '1240px',
    height: '474px',
    left: '188px',
    top: '392px',
  },
  card: {
    width: '1240px',
    height: '474px',
    borderRadius: '16px',
    position: 'absolute',
    left: 0,
    top: 0,
    flexShrink: 0,
    boxShadow: '0px -10px 30px var(--growlio-ink-1)',
  },
  cardIcon: {
    position: 'absolute',
    width: '85px',
    height: '82px',
    left: '40px',
    top: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '24px',
    position: 'absolute',
    width: '482px',
    left: '40px',
    top: '269px',
  },
  cardTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '5px',
    width: '463px',
  },
  cardTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '40px',
    lineHeight: '50px',
    color: 'var(--growlio-surface-21)',
    margin: 0,
  },
  cardDesc: {
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textTransform: 'capitalize',
    color: 'var(--growlio-surface-21)',
    margin: 0,
  },
badgesRow: {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  flexWrap: 'nowrap',
},
  badge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '4px 12px',
    borderRadius: '999px',
    fontFamily: 'var(--font-sans)',
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textTransform: 'capitalize',
    color: 'var(--growlio-surface-21)',
    whiteSpace: 'nowrap',
  },
  cardImage: {
    position: 'absolute',
    width: '476px',
    height: '454px',
    left: '754px',
    top: '10px',
    backgroundColor: 'var(--growlio-surface-21)',
    borderRadius: '12px',
  }
} satisfies Record<string, React.CSSProperties>;

export default Services;