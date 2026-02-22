import DynamicPageTemplate from '@/components/DynamicPage';
import { dynamicPages } from '@/lib/dynamic-pages';

const SLUG_PLACEHOLDER = 'performance';

export default function Page() {
  const data = dynamicPages[SLUG_PLACEHOLDER];
  if (!data) return null;
  return <DynamicPageTemplate data={data} />;
}
