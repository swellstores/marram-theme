import type { ReactElement } from 'react';
import type { ProductData, SiteInfo, Translate } from 'ui-kit';
import { Container, Icon, Image, pricesHiddenFor, ProductInfo } from 'ui-kit';

// The product page, kept spare: a slim column of photo links at the far left, the chosen photo large on a pale plinth
// in the middle, and a narrow column of details on the right that stays in view. The column is blocks (2026-11-25), in
// the order the merchant sets: by default the trail, name and rating (a reviews app's), the price, options, purchase
// choices, quantity and buy buttons (one product form wherever they sit: ui-kit ProductInfo), the up-sells, the
// description, a bundle's items and the attributes as a ruled table; the merchant's notes are collapsible rows, and
// text, promises and app blocks go anywhere. The buy buttons can be hidden, never removed. The theme setting "Show the
// quantity box" (site.theme_settings.product_quantity) still hides the Quantity block. On a phone: the photo, the photo
// links in a row, then the details. Everything about the product is the store's; nothing without one. The retired
// fields are what blocks hold now (Pairs with, the Details table, collapsible rows); a template from before blocks gets
// the default blocks (the platform's lazy migration) with its old values carried into them (migrate).
export const schema = {
  label: 'Product focus',
  fields: [
    { id: 'product', type: 'product', label: 'Product', default: 'current' },
    { id: 'plinth', type: 'select', label: 'Photo background', options: ['pale', 'none'], default: 'pale' },
    { id: 'pairs', type: 'product_list', label: 'Goes with (the product\'s up-sells)', max: 4, retired: true },
    { id: 'show_attributes', type: 'select', label: 'Product attributes table', options: ['show', 'hide'], retired: true },
    {
      id: 'fine_print', type: 'list', label: 'Notes on every product (shipping, returns, care)', max: 5, retired: true,
      item: [
        { id: 'name', type: 'text', label: 'Title' },
        { id: 'words', type: 'textarea', label: 'Text' },
      ],
    },
  ],
  blocks: {
    types: [
      'product_breadcrumbs', 'product_title', 'product_rating', 'product_price', 'variant_picker', 'purchase_options', 'product_quantity', 'add_to_cart',
      'product_description', 'details_table', 'product_specs', 'product_stock', 'collapsible_row', 'text', 'pairs_with', 'bundle_items', 'promises', 'app_block',
    ],
    max: 30,
    default: [
      { type: 'product_breadcrumbs' }, { type: 'product_title' }, { type: 'product_rating' }, { type: 'product_price' }, { type: 'variant_picker' },
      { type: 'purchase_options' }, { type: 'product_quantity' }, { type: 'add_to_cart' }, { type: 'pairs_with', props: { products: { from: 'up_sells', limit: 3 } } },
      { type: 'product_description' }, { type: 'bundle_items' }, { type: 'details_table' },
    ],
    required: ['add_to_cart'],
    migrate: [
      { block: 'pairs_with', props: { products: 'pairs' } },
      { block: 'details_table', when: { show_attributes: 'hide' }, hide: true },
      { add: 'collapsible_row', items: 'fine_print', props: { title: 'name', text: 'words' }, set: { open: 'closed' }, after: 'details_table' },
    ],
  },
} as const;

// The column's blocks in this theme's look: the core blocks' own inline sizes give way to the spare type (small body
// type, light headings), and the buy box's parts sit closer together than the column's other blocks, as one form did.
export const styles = `
& .mr-focus { display: grid; grid-template-columns: 72px minmax(0, 7fr) minmax(0, 4fr); gap: var(--uk-space-6) clamp(20px, 3.4vw, 56px); align-items: start; }
& .mr-thumbs { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; position: sticky; top: calc(var(--uk-header-sticky, 0px) + var(--uk-space-5)); }
& .mr-thumbs a { display: block; aspect-ratio: 1 / 1; background: var(--uk-color-surface); outline: 1px solid transparent; outline-offset: 3px; transition: outline-color .2s ease; }
& .mr-thumbs a[aria-current="true"], & .mr-thumbs a:hover { outline-color: var(--uk-color-line-strong); }
& .mr-side { position: sticky; top: calc(var(--uk-header-sticky, 0px) + var(--uk-space-5)); }
& .mr-facts { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); margin: 0; font-size: var(--uk-text-sm); }
& .mr-facts dt, & .mr-facts dd { margin: 0; padding: 10px 0; border-top: 1px solid var(--uk-color-line); }
& .mr-facts dt { color: var(--uk-color-text-muted); }
& .mr-side .uk-product-trail { margin-bottom: var(--uk-space-5); font-size: var(--uk-text-xs); }
& .mr-side [data-block-type="product_title"] > .uk-heading { margin: 0 !important; font-size: var(--uk-heading-lg); }
& .mr-side .uk-product-rating { gap: 8px; margin: var(--uk-space-3) 0 0; font-size: var(--uk-text-xs); }
& .mr-side [data-block-type="product_rating"] .uk-stars { display: inline-flex; color: var(--uk-color-highlight); }
& .mr-side [data-block-type="product_rating"] .uk-stars svg { width: 12px; height: 12px; }
& .mr-side .uk-product-info > [data-block-type="product_price"] ~ :is([data-block-type="variant_picker"], [data-block-type="purchase_options"], [data-block-type="product_quantity"], [data-block-type="add_to_cart"]) { margin-top: calc(var(--uk-space-5) - var(--uk-space-6)); }
& .mr-noqty [data-block-type="product_quantity"] { display: none !important; }
& .mr-side .uk-pairs-heading { font-family: var(--uk-font-body); font-weight: 500; }
& .mr-side [data-block-type="bundle_items"] h2 { font-family: var(--uk-font-body); font-weight: 500 !important; }
& .mr-side [data-block-type="product_description"] > div { font-size: var(--uk-text-sm) !important; line-height: 1.75; }
& .mr-side [data-block-type="bundle_items"] ul { display: block !important; line-height: 1.9; }
& .mr-side [data-block-type="bundle_items"] a { text-underline-offset: auto !important; }
& .mr-side .uk-product-rows .uk-disclosure > summary { font-size: var(--uk-text-sm); font-weight: 400; }
& .mr-side .uk-product-rows .uk-disclosure > summary .uk-icon { width: 14px; height: 14px; }
& .mr-side .uk-product-rows .uk-disclosure > p { font-size: var(--uk-text-sm); }
@media (max-width: 900px) {
  & .mr-focus { grid-template-columns: minmax(0, 1fr); }
  & .mr-focus > .mr-stage { order: -1; }
  & .mr-thumbs { position: static; grid-auto-flow: column; grid-auto-columns: 64px; overflow-x: auto; padding: 4px; }
  & .mr-side { position: static; }
  & .mr-focus > :first-child:empty { display: none; }
}
`;

type Props = {
  blocks?: ReactElement[]; // the info column's blocks
  t: Translate; site?: SiteInfo;
  product?: ProductData | null; plinth?: string;
};

export default function ProductFocus(p: Props) {
  const { t } = p;
  const item = p.product && typeof p.product === 'object' ? p.product : null;
  if (!item) return <>{p.blocks}</>;
  const own = p.site?.page.kind === 'product' && item.url === p.site.page.path;
  const lead = item.selected?.image ?? item.image;
  const photos = (Array.isArray(item.images) ? item.images : []).filter((x) => x && x.url);
  const hidden = pricesHiddenFor(p.site, t('product.sign_in_prices'), { label: t('product.prices_pending'), href: p.site?.theme_settings?.apply_page });
  const pale = p.plinth !== 'none';
  return (
    <section style={{ padding: 'var(--uk-space-6) 0 var(--uk-section-md)' }}>
      <Container>
        <div className="mr-focus">
          <div>
            {photos.length > 1 ? (
              <ul className="mr-thumbs" aria-label={t('product_info.photos') || undefined}>
                {photos.map((ph, i) => (
                  <li key={ph.url}>
                    <a href={ph.url} data-site-photo="" aria-current={ph.url === lead?.url ? 'true' : undefined} className="uk-media">
                      <Image image={ph} alt={ph.alt && ph.alt !== item.name ? ph.alt : t('product.photo', { number: i + 1 }) || `${item.name} ${i + 1}`} sizes="72px" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className="mr-stage" style={{ padding: pale ? 'clamp(20px, 5vw, 80px)' : 0, background: pale ? 'var(--uk-color-surface)' : undefined }}>
            <div className="uk-media" style={{ aspectRatio: '1 / 1' }}>
              {lead ? <Image image={lead} sizes="(max-width: 900px) calc(100vw - 88px), 560px" priority variantImage /> : <span style={{ display: 'grid', placeItems: 'center', height: '100%', color: 'var(--uk-color-text-subtle)' }}><Icon name="bag" size={64} /></span>}
            </div>
          </div>
          <div className={p.site?.theme_settings?.product_quantity === false ? 'mr-side mr-noqty' : 'mr-side'}>
            <ProductInfo product={item} primary={own} locale={p.site?.locale} pricesHidden={hidden} blocks={p.blocks} style={{ gap: 'var(--uk-space-6)' }} />
          </div>
        </div>
      </Container>
    </section>
  );
}
