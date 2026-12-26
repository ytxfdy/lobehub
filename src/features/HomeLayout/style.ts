import { createStaticStyles } from '@lobehub/ui';

export const styles = createStaticStyles(({ css }) => ({
  // Absolutely positioned container, fills parent
  absoluteContainer: css`
    position: absolute;
    inset: 0;
  `,

  // Content area - dark mode
  contentDark: css`
    overflow: hidden;
    background: linear-gradient(to bottom, #0b1f36, #12375f);
  `,

  // Content area - light mode
  contentLight: css`
    overflow: hidden;
    background: linear-gradient(160deg, #d8e9ff, #b8d4ff);
  `,
}));
