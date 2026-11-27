import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {colors, fonts} from '../styles/theme';

export type TreeNode = {label: string; children?: TreeNode[]};

type Placed = {label: string; x: number; y: number; parent?: {x: number; y: number}; order: number};

const layout = (root: TreeNode, width: number, levelGap: number): Placed[] => {
  const leaves = (n: TreeNode): number => (n.children?.length ? n.children.reduce((s, c) => s + leaves(c), 0) : 1);
  const total = leaves(root);
  const out: Placed[] = [];
  let order = 0;
  const walk = (n: TreeNode, depth: number, left: number, parent?: {x: number; y: number}) => {
    const span = (leaves(n) / total) * width;
    const x = left + span / 2;
    const y = depth * levelGap;
    out.push({label: n.label, x, y, parent, order: order++});
    let cursor = left;
    (n.children ?? []).forEach((c) => {
      walk(c, depth + 1, cursor, {x, y});
      cursor += (leaves(c) / total) * width;
    });
  };
  walk(root, 0, 0);
  return out;
};

/** Parent-child hierarchy that grows node by node. Works for the DOM, file trees, org charts. */
export const TreeDiagram: React.FC<{root: TreeNode; width?: number; levelGap?: number; stagger?: number}> = ({root, width = 1500, levelGap = 150, stagger = 12}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const nodes = layout(root, width, levelGap);
  return (
    <div style={{position: 'relative', width, height: 600}}>
      <svg width={width} height={600} style={{position: 'absolute', inset: 0}}>
        {nodes.map((n, i) => {
          if (!n.parent) return null;
          const p = spring({frame: frame - n.order * stagger, fps, config: {damping: 200}});
          return (
            <line
              key={i}
              x1={n.parent.x}
              y1={n.parent.y + 28}
              x2={interpolate(p, [0, 1], [n.parent.x, n.x])}
              y2={interpolate(p, [0, 1], [n.parent.y + 28, n.y - 28])}
              stroke={colors.cyan}
              strokeWidth={3}
              opacity={0.7}
            />
          );
        })}
      </svg>
      {nodes.map((n, i) => {
        const p = spring({frame: frame - n.order * stagger, fps, config: {damping: 14}});
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: n.x,
              top: n.y,
              transform: `translate(-50%, -50%) scale(${p})`,
              padding: '10px 22px',
              borderRadius: 14,
              background: colors.panel,
              border: `1px solid ${colors.cyan}`,
              boxShadow: `0 0 24px rgba(34,211,238,0.35)`,
              fontFamily: fonts.mono,
              fontSize: 30,
              color: colors.tag,
            }}
          >
            {n.label}
          </div>
        );
      })}
    </div>
  );
};
