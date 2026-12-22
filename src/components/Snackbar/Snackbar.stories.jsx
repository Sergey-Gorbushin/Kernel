import React from 'react';
import { DesignSystemSectionPage } from '../shared/DesignSystemSectionPage';
import { Snackbar } from './Snackbar';

export default {
  title: 'Design System/Snackbar',
  parameters: { layout: 'fullscreen' },
};

const stack = { display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 494 };

/** All snackbar variants from the Figma frame. */
export const Variants = () => (
  <DesignSystemSectionPage title="Снэкбар">
    <div style={stack}>
      <Snackbar text="Только текст" showIcon={false} showActions={false} showClose={false} />
      <Snackbar text="С иконкой и опциональными кнопками" />
      <Snackbar text="Без иконки и опциональными кнопками" showIcon={false} />
      <Snackbar text="С иконкой в две строки, но лучше так не делать и оставлять сообщения коротко" />
      <Snackbar
        actionLayout="down"
        text="Только текст. Можно писать сколько угодно, но желательно не много. Две опциональные кнопки снизу"
        primaryAction="Action 1"
        secondaryAction="Action 2"
      />
    </div>
  </DesignSystemSectionPage>
);
Variants.parameters = { controls: { disable: true } };

/** Playground — use the Controls panel to flip the layout, icon, actions and close button. */
export const Playground = (args) => (
  <DesignSystemSectionPage title="Снэкбар">
    <div style={stack}>
      <Snackbar {...args} />
    </div>
  </DesignSystemSectionPage>
);
Playground.argTypes = {
  actionLayout: { control: 'inline-radio', options: ['right', 'down'] },
  showIcon: { control: 'boolean' },
  showActions: { control: 'boolean' },
  showClose: { control: 'boolean' },
};
Playground.args = { text: 'Snackbar Text', actionLayout: 'right', showIcon: true, showActions: true, showClose: true, primaryAction: 'Action', secondaryAction: '' };
