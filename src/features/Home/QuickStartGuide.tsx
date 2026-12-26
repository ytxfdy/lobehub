import { cssVar } from '@lobehub/ui/stylex/cssVar.stylex';
import * as stylex from '@stylexjs/stylex';
import { SparklesIcon } from 'lucide-react';

const styles = stylex.create({
  card: {
    width: '100%',
    boxSizing: 'border-box',
    paddingBlock: 18,
    paddingInline: 18,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'rgba(59, 130, 246, 0.22)',
    borderRadius: 20,
    backgroundColor: cssVar.colorBgContainer,
    backgroundImage: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(14, 165, 233, 0.03))',
    boxShadow: cssVar.boxShadowTertiary,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBlockEnd: 14,
  },
  icon: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: 34,
    height: 34,
    borderRadius: 11,
    color: '#ffffff',
    backgroundColor: '#2563eb',
    fontSize: 18,
  },
  heading: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    minWidth: 0,
  },
  title: {
    margin: 0,
    color: cssVar.colorText,
    fontSize: 16,
    fontWeight: 600,
    lineHeight: 1.4,
  },
  subtitle: {
    margin: 0,
    color: cssVar.colorTextSecondary,
    fontSize: 12,
    lineHeight: 1.5,
  },
  steps: {
    display: 'grid',
    gridTemplateColumns: {
      'default': '1fr',
      '@media (min-width: 640px)': 'repeat(3, minmax(0, 1fr))',
    },
    gap: 12,
    margin: 0,
    padding: 0,
    listStyle: 'none',
  },
  step: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 12,
    minWidth: 0,
    paddingBlock: 12,
    paddingInline: 14,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'rgba(59, 130, 246, 0.16)',
    borderRadius: 14,
    backgroundColor: 'rgba(37, 99, 235, 0.06)',
  },
  stepNumber: {
    display: 'flex',
    flexShrink: 0,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: '50%',
    color: '#ffffff',
    backgroundColor: '#2563eb',
    fontSize: 13,
    fontWeight: 700,
    lineHeight: 1,
  },
  stepCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    minWidth: 0,
  },
  stepTitle: {
    color: cssVar.colorText,
    fontSize: 15,
    fontWeight: 600,
    lineHeight: 1.4,
  },
  stepDescription: {
    color: cssVar.colorTextSecondary,
    fontSize: 12,
    lineHeight: 1.55,
  },
});

const STEPS = [
  { description: '从下方模型菜单中挑选适合的模型。', title: '选择模型' },
  { description: '在聊天框里输入你想问的问题。', title: '输入问题' },
  { description: '发送问题，查看模型给出的回答。', title: '获得回答' },
];

const QuickStartGuide = () => (
  <section aria-label={'快速开始'} lang={'zh-CN'} {...stylex.props(styles.card)}>
    <div {...stylex.props(styles.header)}>
      <span aria-hidden={'true'} {...stylex.props(styles.icon)}>
        <SparklesIcon />
      </span>
      <div {...stylex.props(styles.heading)}>
        <h2 {...stylex.props(styles.title)}>快速开始</h2>
        <p {...stylex.props(styles.subtitle)}>跟着这三步，开始你的第一次对话。</p>
      </div>
    </div>
    <ol {...stylex.props(styles.steps)}>
      {STEPS.map((step, index) => (
        <li key={step.title} {...stylex.props(styles.step)}>
          <span aria-hidden={'true'} {...stylex.props(styles.stepNumber)}>
            {index + 1}
          </span>
          <div {...stylex.props(styles.stepCopy)}>
            <span {...stylex.props(styles.stepTitle)}>{step.title}</span>
            <span {...stylex.props(styles.stepDescription)}>{step.description}</span>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default QuickStartGuide;
