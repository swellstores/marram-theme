import type { SectionContext, Translate } from 'ui-kit';
import { sectionProduct } from 'ui-kit';

// A product section's block: the product's attributes from the store as a ruled table (name, then values), under the
// Store text heading "Details". Nothing without any.
export const schema = { label: 'Details table', icon: 'list', fields: [] } as const;

type Props = { t: Translate; section?: SectionContext };

export default function DetailsTable({ t, section }: Props) {
  const item = sectionProduct(section);
  const facts = item ? item.attributes.filter((a) => a.values.length) : [];
  if (!facts.length) return null;
  return (
    <div>
      {t('product_info.details') ? <h2 style={{ margin: '0 0 var(--uk-space-2)', fontFamily: 'var(--uk-font-body)', fontSize: 'var(--uk-text-sm)', fontWeight: 500, color: 'var(--uk-color-heading)' }}>{t('product_info.details')}</h2> : null}
      <dl className="mr-facts">
        {facts.map((a) => [<dt key={`${a.id}-n`}>{a.name}</dt>, <dd key={`${a.id}-v`}>{a.values.join(', ')}</dd>])}
      </dl>
    </div>
  );
}
