'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Coffee, Sparkles, House, Shirt, Footprints, Cpu, Car, Smartphone, Search, FileText, Pencil, X } from 'lucide-react';

// Accent + status pill per brief status
const STATUS_STYLE = {
  ready:            { accent:'#059669', pill:{ bg:'#ECFDF5', color:'#047857', dot:'#10B981' }, label:'Active',      pulse:false },
  processing:       { accent:'#0369A1', pill:{ bg:'#F0F9FF', color:'#075985', dot:'#0EA5E9' }, label:'In Progress', pulse:true  },
  waiting_for_data: { accent:'#D97706', pill:{ bg:'#FFFBEB', color:'#B45309', dot:'#F59E0B' }, label:'Waiting for data', pulse:true },
  draft:            { accent:'#94A3B8', pill:{ bg:'#F1F5F9', color:'#475569', dot:'#94A3B8' }, label:'Draft',       pulse:false },
};

// SVG icon per category (no emoji icons)
const CATEGORY_ICON = {
  'FMCG — Food & Beverages':  Coffee,
  'FMCG — Personal Care':     Sparkles,
  'FMCG — Home Care':         House,
  'Fashion & Apparel':        Shirt,
  'Sportswear & Footwear':    Footprints,
  'Electronics & Technology': Cpu,
  'Automotive':               Car,
  'Beauty & Cosmetics':       Sparkles,
  'Telecom':                  Smartphone,
  'Google Keyword Advertising': Search,
};

const DEFAULT_STYLE = STATUS_STYLE.draft;

// Category colour accent for the icon circle
const CATEGORY_COLOR = {
  'FMCG — Food & Beverages':  '#D97706',
  'FMCG — Personal Care':     '#EC4899',
  'FMCG — Home Care':         '#059669',
  'Fashion & Apparel':         '#7C3AED',
  'Sportswear & Footwear':     '#0369A1',
  'Electronics & Technology':  '#0891B2',
  'Automotive':                '#DC2626',
  'Beauty & Cosmetics':        '#EC4899',
  'Telecom':                   '#7C3AED',
};
const DEFAULT_COLOR = '#0369A1';

export default function BriefCard({
  href,
  brand,
  meta,
  tags = [],
  footerItems = [],
  isDraft,
  status = 'draft',
  slaText,
  category,
  onDelete,
  onEdit,
}) {
  const [hover,    setHover]    = useState(false);
  const [deleting, setDeleting] = useState(false);
  const ss    = STATUS_STYLE[status] || DEFAULT_STYLE;
  const color = CATEGORY_COLOR[category] || DEFAULT_COLOR;
  const CatIcon = CATEGORY_ICON[category] || FileText;

  return (
    <Link href={href || '#'} style={{ display:'block', textDecoration:'none', color:'inherit' }}>
      <div
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          background:    '#fff',
          borderRadius:  20,
          overflow:      'hidden',
          border:        hover ? `1.5px solid ${color}50` : '1.5px solid #E2E8F0',
          boxShadow:     hover
            ? `0 10px 24px ${color}1c, 0 2px 8px rgba(0,0,0,.06)`
            : '0 1px 4px rgba(0,0,0,.05)',
          transform:     hover ? 'translateY(-2px)' : 'translateY(0)',
          transition:    'all .2s cubic-bezier(.34,1.56,.64,1)',
          cursor:        'pointer',
        }}
      >
        {/* ── Header ── */}
        <div style={{
          background:  '#fff',
          borderTop:   `3px solid ${ss.accent}`,
          padding:     '14px 16px 10px',
          position:    'relative',
        }}>
          <div style={{ position:'relative', display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:10 }}>
            {/* Category icon */}
            <div aria-hidden="true" style={{
              width:38, height:38, borderRadius:10,
              background:`${color}14`, color,
              display:'flex', alignItems:'center', justifyContent:'center',
              border:`1px solid ${color}26`,
            }}><CatIcon size={19} strokeWidth={2} /></div>

            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              {/* Status pill */}
              <div style={{
                display:'flex', alignItems:'center', gap:5,
                padding:'4px 10px', borderRadius:20,
                background: ss.pill.bg,
                border:`1px solid ${ss.pill.dot}40`,
              }}>
                <span style={{
                  width:6, height:6, borderRadius:'50%',
                  background: ss.pill.dot,
                  display:'inline-block',
                  animation: ss.pulse ? 'bcpulse 1.5s ease-in-out infinite' : 'none',
                }} />
                <span style={{ fontSize:10, fontWeight:700, color: ss.pill.color, letterSpacing:'.06em', textTransform:'uppercase' }}>
                  {ss.label}
                </span>
              </div>

              {/* Edit button — only shown when onEdit prop is provided */}
              {onEdit && (
                <button
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    onEdit();
                  }}
                  title="Edit brief"
                  style={{
                    width:26, height:26, borderRadius:8,
                    background:'#fff',
                    border:'1px solid #E2E8F0',
                    color:'#475569',
                    fontSize:12, fontWeight:700,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    cursor:'pointer',
                    transition:'all .15s',
                    flexShrink:0,
                    lineHeight:1,
                  }}
                  aria-label="Edit brief"
                >
                  <Pencil size={13} />
                </button>
              )}

              {/* Delete button — only shown when onDelete prop is provided */}
              {onDelete && (
                <button
                  onClick={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (deleting) return;
                    if (!window.confirm(`Delete "${brand}"? This cannot be undone.`)) return;
                    setDeleting(true);
                    onDelete();
                  }}
                  title="Delete brief"
                  style={{
                    width:26, height:26, borderRadius:8,
                    background: deleting ? '#F8FAFC' : '#fff',
                    border:'1px solid #E2E8F0',
                    color:'#64748B',
                    fontSize:13, fontWeight:700,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    cursor: deleting ? 'not-allowed' : 'pointer',
                    transition:'all .15s',
                    flexShrink:0,
                    lineHeight:1,
                  }}
                  aria-label="Delete brief"
                >
                  {deleting ? '…' : <X size={14} />}
                </button>
              )}
            </div>
          </div>

          {/* Brand name */}
          <div style={{
            fontFamily:'var(--font-head)', fontSize:20, fontWeight:400, color:'#020617',
            lineHeight:1.2,
          }}>{brand}</div>
        </div>

        {/* ── Card body ── */}
        <div style={{ padding:'10px 14px 0' }}>
          <div style={{ fontSize:11.5, color:'#64748B', marginBottom:6, lineHeight:1.45 }}>{meta}</div>

          {tags.length > 0 && (
            <div style={{ display:'flex', flexWrap:'wrap', gap:4, marginBottom:8 }}>
              {tags.slice(0, 4).map((tag, i) => (
                <span key={i} style={{
                  background:'#F1F5F9', color:'#475569',
                  padding:'3px 9px', borderRadius:20,
                  fontSize:10, fontWeight:600,
                  whiteSpace: 'nowrap',
                }}>{tag}</span>
              ))}
              {tags.length > 4 && (
                <span style={{
                  background:'#EEF2FF', color:'#4338CA',
                  padding:'3px 9px', borderRadius:20,
                  fontSize:10, fontWeight:700,
                  whiteSpace: 'nowrap',
                }} title={tags.slice(4).join(', ')}>
                  +{tags.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        {isDraft ? (
          <div style={{ padding:'8px 14px 12px' }}>
            <div style={{
              padding:'6px 0', border:'none', background:'transparent',
              fontSize:11.5, fontWeight:700, color:'#64748B',
              display:'flex', alignItems:'center', gap:4,
            }}>✏ Continue Editing →</div>
          </div>
        ) : (
          <div style={{
            display:'flex', gap:0, marginTop:6,
            borderTop:'1px solid #F1F5F9',
          }}>
            {footerItems.map((item, i) => (
              <span key={i} style={{
                flex:1, padding:'8px 10px',
                fontSize:10.5, fontWeight:600, color:'#64748B',
                borderRight: i < footerItems.length - 1 ? '1px solid #F1F5F9' : 'none',
                textAlign:'center',
              }}>{item}</span>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes bcpulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.8)} }
      `}</style>
    </Link>
  );
}
