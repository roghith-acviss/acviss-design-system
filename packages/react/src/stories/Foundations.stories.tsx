import type { Meta, StoryObj } from '@storybook/react-vite';
import { AcIcon, Bell, MagnifyingGlass, CheckCircle, Heart } from '@acviss/icons';
import { cx } from '../utils/cx';

const meta: Meta = { title: 'Foundations/Icons and Focus' };
export default meta;

export const IconSizesAndWeights: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'auto repeat(3, 1fr)',
        gap: 16,
        alignItems: 'center',
      }}
    >
      <span />
      {[16, 20, 24].map((s) => (
        <b key={s} className="ac-text-label-md">
          {s}px
        </b>
      ))}
      {(['regular', 'fill'] as const).map((w) => (
        <FragmentRow key={w} weight={w} />
      ))}
    </div>
  ),
};

function FragmentRow({ weight }: { weight: 'regular' | 'fill' }) {
  return (
    <>
      <b className="ac-text-label-md">{weight === 'regular' ? 'Outline' : 'Filled'}</b>
      {([16, 20, 24] as const).map((s) => (
        <span key={s} style={{ display: 'flex', gap: 12 }}>
          {[Bell, MagnifyingGlass, CheckCircle, Heart].map((I, i) => (
            <AcIcon key={i} icon={I} size={s} weight={weight} />
          ))}
        </span>
      ))}
    </>
  );
}

export const FocusRing: StoryObj = {
  render: () => (
    <button
      className={cx('ac-focus-ring', 'ac-text-label-md')}
      style={{
        padding: '10px 16px',
        borderRadius: 'var(--ac-radius-md)',
        border: '1px solid var(--ac-color-outline-4)',
        background: 'var(--ac-color-surface-container-lowest)',
      }}
    >
      Press Tab to focus me
    </button>
  ),
};

export const TextStyles: StoryObj = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {['display-lg', 'heading-md', 'title-md', 'label-md', 'body-md'].map((c) => (
        <div key={c} className={`ac-text-${c}`}>
          ac-text-{c}: The quick brown fox
        </div>
      ))}
    </div>
  ),
};
