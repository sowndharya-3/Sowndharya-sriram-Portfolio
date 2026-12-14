'use client';
import type { ReactNode } from 'react';
import { CodeXml, PenTool } from 'lucide-react';
import brand from '@/data/brand.json';
import { useAmbient } from './immersive';
import './about-sculpture.css';

// Project the face and its artwork together, keeping the depth of each bevel vertical.
const plane = 'scale(1 .72) rotate(-28)';

function Tile({ blue = false, children }: { blue?: boolean; children?: ReactNode }) {
  return (
    <g>
      <g fill={blue ? 'url(#ss-blue-edge)' : 'url(#ss-ice-edge)'}>
        <use href="#ss-plate" y="15" />
        <use href="#ss-plate" y="10" />
        <use href="#ss-plate" y="5" />
        <use href="#ss-plate" y="1" />
      </g>
      <use href="#ss-plate" y="13" fill="none" stroke="white" strokeOpacity=".32" />
      <use
        href="#ss-plate"
        fill={blue ? 'url(#ss-enamel)' : 'url(#ss-glass)'}
        stroke="url(#ss-rim)"
        strokeWidth="2"
      />
      <g transform={plane}>
        <rect
          x="-67"
          y="-67"
          width="134"
          height="134"
          rx="25"
          fill="none"
          stroke="white"
          strokeOpacity=".36"
        />
        {children}
      </g>
    </g>
  );
}

export function AboutSculpture() {
  const { ref, visible, active } = useAmbient<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="about-sculpture"
      aria-hidden="true"
      data-visible={visible}
      data-tilt={active}
      onPointerMove={(event) => {
        if (!active || event.pointerType !== 'mouse') return;
        const node = event.currentTarget;
        const bounds = node.getBoundingClientRect();
        node.style.setProperty(
          '--ss-x',
          String((event.clientX - bounds.left) / bounds.width - 0.5),
        );
        node.style.setProperty(
          '--ss-y',
          String((event.clientY - bounds.top) / bounds.height - 0.5),
        );
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--ss-x');
        currentTarget.style.removeProperty('--ss-y');
      }}
    >
      <svg viewBox="0 0 460 224" fill="none" focusable="false">
        <defs>
          <rect id="ss-plate" x="-72" y="-72" width="144" height="144" rx="30" transform={plane} />
          <linearGradient id="ss-enamel" x1=".1" y1="0" x2=".76" y2="1">
            <stop stopColor="#9ddcff" />
            <stop offset=".24" stopColor="#599dff" />
            <stop offset=".6" stopColor="#2766ee" />
            <stop offset="1" stopColor="#103fb8" />
          </linearGradient>
          <linearGradient id="ss-glass" x2=".5" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".42" stopColor="#f5faff" />
            <stop offset="1" stopColor="#bdd5fb" />
          </linearGradient>
          <linearGradient id="ss-blue-edge">
            <stop stopColor="#2772e9" />
            <stop offset=".12" stopColor="#1542af" />
            <stop offset=".55" stopColor="#0c2b7b" />
            <stop offset=".69" stopColor="#3779f1" />
            <stop offset=".8" stopColor="#174bb8" />
            <stop offset="1" stopColor="#0d2869" />
          </linearGradient>
          <linearGradient id="ss-ice-edge">
            <stop stopColor="#b7cff3" />
            <stop offset=".14" stopColor="#718fbd" />
            <stop offset=".6" stopColor="#a5c3ee" />
            <stop offset=".69" stopColor="#f0fbff" />
            <stop offset=".79" stopColor="#a3c2ef" />
            <stop offset="1" stopColor="#557bac" />
          </linearGradient>
          <linearGradient id="ss-rim" x2=".42" y2="1">
            <stop stopColor="white" />
            <stop offset="1" stopColor="#bfddff" stopOpacity=".48" />
          </linearGradient>
          <radialGradient id="ss-shadow">
            <stop stopColor="#153e8d" stopOpacity=".26" />
            <stop offset="1" stopColor="#1648ad" stopOpacity="0" />
          </radialGradient>
          <g id="ss-relief" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round">
            {brand.paths.map(({ d, accent }) => (
              <path key={d} d={d} transform={accent ? 'translate(6 0)' : 'translate(-6 0)'} />
            ))}
          </g>
        </defs>
        <g fill="url(#ss-shadow)">
          <ellipse cx="228" cy="196" rx="109" ry="25" />
          <ellipse cx="68" cy="177" rx="51" ry="11" />
          <ellipse cx="391" cy="123" rx="48" ry="11" />
        </g>
        <g stroke="#668cbe" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M47 113V78L104 49 153 69M308 128L359 153 414 126V87" strokeDasharray="3 5" />
          <path d="M73 139L122 163 166 141M295 82L341 58 383 78" />
          <g fill="#e9f3ff" stroke="#3975cb" strokeWidth="2">
            <circle cx="104" cy="49" r="4" />
            <circle cx="359" cy="153" r="4" />
            <circle cx="122" cy="163" r="3" />
            <circle cx="341" cy="58" r="3" />
          </g>
          <path d="M135 18v12m-6-6h12M397 153v16m-8-8h16M26 149v9m-4.5-4.5h9" />
        </g>
        <g transform="translate(230 129)">
          <g className="ss-foundation">
            <Tile />
          </g>
        </g>
        <g transform="translate(230 102)">
          <g className="ss-middle">
            <Tile />
            <use href="#ss-plate" fill="#3a74cd" opacity=".28" />
          </g>
        </g>
        <g transform="translate(230 73)">
          <g className="ss-crown">
            <Tile blue>
              <g transform="scale(1.36) translate(-49 -44)">
                <use href="#ss-relief" y="4" stroke="#10379c" opacity=".75" />
                <use href="#ss-relief" y="2" stroke="#a5caff" />
                <use href="#ss-relief" stroke="white" />
              </g>
            </Tile>
          </g>
        </g>
        <g transform="translate(68 119) scale(.49)">
          <g className="ss-design">
            <Tile>
              <PenTool x="-37" y="-37" size={74} strokeWidth={2.2} color="#2056b7" />
            </Tile>
          </g>
        </g>
        <g transform="translate(391 75) scale(.49)">
          <g className="ss-code">
            <Tile>
              <CodeXml x="-42" y="-42" size={84} strokeWidth={2.4} color="#2056b7" />
            </Tile>
          </g>
        </g>
      </svg>
    </div>
  );
}
