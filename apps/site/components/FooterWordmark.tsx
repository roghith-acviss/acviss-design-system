import { asset } from '@/lib/base';

export default function FooterWordmark() {
  return (
    <img
      src={asset('/brand/logo-full.png')}
      alt="Acviss, Building Trust"
      style={{ display: 'block', width: 'min(80%, 900px)', margin: '0 auto' }}
    />
  );
}
