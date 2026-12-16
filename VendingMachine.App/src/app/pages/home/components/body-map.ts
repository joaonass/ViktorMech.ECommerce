import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

type Zone = 'neural' | 'optic' | 'limbs' | 'power' | 'dermal' | 'exo';

interface LoadoutNode {
  n: string;
  zone: Zone;
  tag: string;
  name: string;
  text: string;
  href: string;
  side: 'left' | 'right';
  hx: number;
  hy: number;
  ly: number;
  path: string;
}

const LEFT_EDGE = 250;
const RIGHT_EDGE = 750;

function connect(hx: number, hy: number, ly: number, side: 'left' | 'right'): string {
  const edge = side === 'left' ? LEFT_EDGE : RIGHT_EDGE;
  const dir = side === 'left' ? -1 : 1;
  const dy = ly - hy;
  if (dy === 0) {
    return `M${hx} ${hy}H${edge}`;
  }
  const bendX = hx + dir * 30;
  return `M${hx} ${hy}H${bendX}L${bendX + dir * Math.abs(dy)} ${ly}H${edge}`;
}

function node(
  n: string, zone: Zone, tag: string, name: string, text: string, href: string,
  side: 'left' | 'right', hx: number, hy: number, ly: number
): LoadoutNode {
  return { n, zone, tag, name, text, href, side, hx, hy, ly, path: connect(hx, hy, ly, side) };
}

@Component({
  selector: 'app-body-map',
  standalone: true,
  templateUrl: './body-map.html',
  styleUrl: './body-map.css',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BodyMap {
  readonly nodes: LoadoutNode[] = [
    node('01', 'neural', 'CÉREBRO', 'Neural Links', 'Interfaces entre mente e máquina.', '/categorias/neural-links', 'left', 500, 58, 120),
    node('02', 'limbs', 'MEMBROS', 'Chrome Limbs', 'Braços e mãos cibernéticos.', '/categorias/chrome-limbs', 'left', 394, 320, 320),
    node('06', 'exo', 'PERNAS', 'Exo Frames', 'Estruturas de suporte e força.', '/categorias/exo-frames', 'left', 457, 520, 600),
    node('03', 'optic', 'OLHOS', 'Optic Systems', 'Visão aumentada e sensores.', '/categorias/optic-systems', 'right', 522, 100, 60),
    node('05', 'power', 'PEITO', 'Power Cores', 'Energia compacta para o corpo.', '/categorias/power-cores', 'right', 500, 228, 190),
    node('04', 'dermal', 'PELE', 'Dermal Plating', 'Blindagem leve para a pele.', '/categorias/dermal-plating', 'right', 536, 300, 400)
  ];
}
