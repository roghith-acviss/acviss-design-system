import type { Metadata } from 'next';
import './docs.css';
import DocsShell from '@/components/docs/DocsShell';

export const metadata: Metadata = {
  title: { default: 'Docs · Acviss Design System', template: '%s · Acviss docs' },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
