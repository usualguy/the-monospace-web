import{t as e}from"./helpers-jHxPOkvA.js";import{t}from"./rolldown-runtime-Dh6celcD.js";function n(e,t,n){return`<tr><th class="width-min">${e}</th>${t.map(e=>`<td class="width-min">
        <span class="swatch" style="--sw: var(--${n}-${e})"></span> ${e}
      </td>`).join(``)}<td class="width-auto"></td></tr>`}var r,i,a,o,s,c,l,u;function d(){return(d=t((()=>{r={title:`Foundations/Colour`},i=[0,50,100,200,300,400,500,600,700,800,900,950,1e3],a=[50,100,200,300,400,500,600,700,800,900],o=[`accent`,`success`,`warning`,`danger`],s={render:()=>e`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        ${n(`Neutral`,i,`n`)}
        ${o.map(e=>n(e[0].toUpperCase()+e.slice(1),a,e)).join(``)}
      </table>
    </div>`},c={render:()=>e`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        ${[`color-bg`,`color-bg-subtle`,`color-bg-muted`,`color-text`,`color-text-muted`,`color-border`,`color-focus`,`color-accent`,`color-success`,`color-warning`,`color-danger`].map(e=>`<tr><th class="width-min">--${e}</th>
               <td class="width-min"><span class="swatch" style="--sw: var(--${e})"></span></td>
               <td class="width-auto"></td></tr>`).join(``)}
      </table>
    </div>`},l={render:()=>e`
    <div class="row">
      <span class="badge badge--solid badge--accent">Accent fill</span>
      <span class="badge badge--solid badge--success">Success fill</span>
      <span class="badge badge--solid badge--warning">Warning fill</span>
      <span class="badge badge--solid badge--danger">Danger fill</span>
    </div>`},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        \${ramp('Neutral', NEUTRAL, 'n')}
        \${HUES.map(h => ramp(h[0].toUpperCase() + h.slice(1), HUE_STEPS, h)).join('')}
      </table>
    </div>\`
}`,...s.parameters?.docs?.source},description:{story:`The four colours index.css uses keep their exact values but are now the
visible surface of a full ramp. Neutrals pass through the original greys:
#eee is step 100, #666 is step 600, #111 is step 950.

Step index carries a fixed contract in both themes — 50/100 light-theme tint
surfaces, 200/300 dark-theme ink, 500/600 light-theme ink, 800/900
dark-theme tint surfaces. Switch the Theme toolbar to see the inversion.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div>
      <style>
        .swatch {
          display: inline-block;
          width: 2ch;
          height: var(--space-1);
          vertical-align: top;
          background: var(--sw);
          border: var(--border-width-thin) solid var(--color-border-muted);
        }
      </style>
      <table>
        \${['color-bg', 'color-bg-subtle', 'color-bg-muted', 'color-text', 'color-text-muted', 'color-border', 'color-focus', 'color-accent', 'color-success', 'color-warning', 'color-danger'].map(t => \`<tr><th class="width-min">--\${t}</th>
               <td class="width-min"><span class="swatch" style="--sw: var(--\${t})"></span></td>
               <td class="width-auto"></td></tr>\`).join('')}
      </table>
    </div>\`
}`,...c.parameters?.docs?.source},description:{story:`What components actually address. Raw ramp steps are theme-independent and
 must never be used directly — these aliases are what flip.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => frag\`
    <div class="row">
      <span class="badge badge--solid badge--accent">Accent fill</span>
      <span class="badge badge--solid badge--success">Success fill</span>
      <span class="badge badge--solid badge--warning">Warning fill</span>
      <span class="badge badge--solid badge--danger">Danger fill</span>
    </div>\`
}`,...l.parameters?.docs?.source},description:{story:`Every pairing here is asserted by tools/check-contrast.py at >=4.5:1 for
 text and >=3:1 for borders and focus rings, in both themes.`,...l.parameters?.docs?.description}}},u=[`Ramps`,`SemanticAliases`,`OnFills`]})))()}d();export{l as OnFills,s as Ramps,c as SemanticAliases,u as __namedExportsOrder,r as default};