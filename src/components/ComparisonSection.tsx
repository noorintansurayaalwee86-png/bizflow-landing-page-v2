import { Check, Minus, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COMPARISON_CONTENT,
  SITE_CONFIG,
  getWhatsAppUrl,
  type ComparisonRow,
} from '../data/siteContent';
import { Reveal } from './Reveal';

type MobileTab = 'compare' | 'basic' | 'ultimate';

interface GroupedComparison {
  label: string;
  items: Exclude<ComparisonRow, { type: 'group' }>[];
}

export function ComparisonSection() {
  const [mobileTab, setMobileTab] = useState<MobileTab>('compare');

  const groups = useMemo<GroupedComparison[]>(() => {
    const result: GroupedComparison[] = [];
    for (const row of COMPARISON_CONTENT.rows) {
      if (row.type === 'group') {
        result.push({ label: row.label, items: [] });
      } else if (result.length > 0) {
        result[result.length - 1].items.push(row);
      }
    }
    return result;
  }, []);

  const basicWaUrl = getWhatsAppUrl('basic');
  const ultimateWaUrl = getWhatsAppUrl('ultimate');

  return (
    <section className="beige" id="banding">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{COMPARISON_CONTENT.eyebrow}</span>
          <h2>{COMPARISON_CONTENT.heading}</h2>
          <p className="lead">{COMPARISON_CONTENT.lead}</p>
        </Reveal>

        <Reveal staggerIndex={1}>
          {/* ===== DESKTOP & TABLET MODERN COMPARISON TABLE ===== */}
          <div className="cmp-desktop">
          <div className="cmp-shell">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th scope="col" className="cmp-th-feature">
                    <span className="cmp-th-kicker">Perbandingan penuh</span>
                    <span className="cmp-th-title">{COMPARISON_CONTENT.headers.feature}</span>
                  </th>
                  <th scope="col" className="cmp-th-basic">
                    <div className="cmp-plan-head">
                      <div className="cmp-plan-top">
                        <span className="cmp-plan-name">{COMPARISON_CONTENT.headers.basic}</span>
                        <span className="cmp-plan-price">
                          <strong>{SITE_CONFIG.prices.basic.launch}</strong>
                          <s>{SITE_CONFIG.prices.basic.original}</s>
                        </span>
                      </div>
                      <span className="cmp-plan-sub">
                        {COMPARISON_CONTENT.headers.basicSubtitle}
                      </span>
                    </div>
                  </th>
                  <th scope="col" className="cmp-th-ultimate">
                    <div className="cmp-plan-head">
                      <div className="cmp-plan-top">
                        <span className="cmp-plan-name">
                          {COMPARISON_CONTENT.headers.ultimate}
                          <span className="cmp-plan-tag">Ekstra</span>
                        </span>
                        <span className="cmp-plan-price">
                          <strong>{SITE_CONFIG.prices.ultimate.launch}</strong>
                          <s>{SITE_CONFIG.prices.ultimate.original}</s>
                        </span>
                      </div>
                      <span className="cmp-plan-sub">
                        {COMPARISON_CONTENT.headers.ultimateSubtitle}
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {groups.map((group) => (
                  <GroupRows key={group.label} group={group} />
                ))}
              </tbody>

              <tfoot>
                <tr className="cmp-foot-row">
                  <td className="cmp-foot-note">
                    <span>Pilih pakej dan terus mesej kami di WhatsApp</span>
                  </td>
                  <td className="cmp-foot-basic">
                    <a
                      className="btn btn-ghost btn-ghost-charcoal cmp-cta"
                      href={basicWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Order Basic · {SITE_CONFIG.prices.basic.launch}
                    </a>
                  </td>
                  <td className="cmp-foot-ultimate">
                    <a
                      className="btn btn-gold cmp-cta"
                      href={ultimateWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Order Ultimate · {SITE_CONFIG.prices.ultimate.launch}
                    </a>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          </div>

          {/* ===== MOBILE RESPONSIVE COMPARISON CARDS ===== */}
          <div className="cmp-mobile">
          <div className="cmp-m-summary">
            <div className="cmp-m-plan">
              <span className="cmp-m-plan-name">{COMPARISON_CONTENT.headers.basic}</span>
              <div className="cmp-m-plan-price">
                <strong>{SITE_CONFIG.prices.basic.launch}</strong>
                <s>{SITE_CONFIG.prices.basic.original}</s>
              </div>
              <span className="cmp-m-plan-sub">{COMPARISON_CONTENT.headers.basicSubtitle}</span>
            </div>
            <div className="cmp-m-plan is-ultimate">
              <span className="cmp-m-plan-name">
                {COMPARISON_CONTENT.headers.ultimate}
                <span className="cmp-plan-tag">Ekstra</span>
              </span>
              <div className="cmp-m-plan-price">
                <strong>{SITE_CONFIG.prices.ultimate.launch}</strong>
                <s>{SITE_CONFIG.prices.ultimate.original}</s>
              </div>
              <span className="cmp-m-plan-sub">{COMPARISON_CONTENT.headers.ultimateSubtitle}</span>
            </div>
          </div>

          <div className="cmp-m-tabs" role="tablist" aria-label="Mod paparan perbandingan">
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'compare'}
              className={`cmp-m-tab${mobileTab === 'compare' ? ' is-active' : ''}`}
              onClick={() => setMobileTab('compare')}
            >
              Banding
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'basic'}
              className={`cmp-m-tab${mobileTab === 'basic' ? ' is-active' : ''}`}
              onClick={() => setMobileTab('basic')}
            >
              Basic ({SITE_CONFIG.prices.basic.launch})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'ultimate'}
              className={`cmp-m-tab${mobileTab === 'ultimate' ? ' is-active' : ''}`}
              onClick={() => setMobileTab('ultimate')}
            >
              Ultimate ({SITE_CONFIG.prices.ultimate.launch})
            </button>
          </div>

          <div className="cmp-m-groups">
            {groups.map((group) => {
              const visibleItems =
                mobileTab === 'basic'
                  ? group.items.filter(
                      (item) => item.type === 'price' || item.basic !== null,
                    )
                  : group.items;

              if (visibleItems.length === 0) return null;

              return (
                <div key={group.label} className="cmp-m-group">
                  <div className="cmp-m-group-head">
                    <span>{group.label}</span>
                    <span className="cmp-group-count">{visibleItems.length} item</span>
                  </div>

                  <div className="cmp-m-cards">
                    {visibleItems.map((item) => {
                      if (item.type === 'price') {
                        return (
                          <div key={item.feature} className="cmp-m-card">
                            <div className="cmp-m-feat-row">
                              <span className="cmp-m-feat">{item.feature}</span>
                            </div>
                            <div
                              className={`cmp-m-cols${mobileTab !== 'compare' ? ' is-single' : ''}`}
                            >
                              {mobileTab !== 'ultimate' ? (
                                <div className="cmp-m-col is-basic">
                                  <span className="cmp-m-col-label">Basic</span>
                                  <span className="cmp-price-inline">
                                    <strong>{item.basicLaunch}</strong>
                                    <s>{item.basicOriginal}</s>
                                  </span>
                                </div>
                              ) : null}
                              {mobileTab !== 'basic' ? (
                                <div className="cmp-m-col is-ultimate">
                                  <span className="cmp-m-col-label">Ultimate</span>
                                  <span className="cmp-price-inline">
                                    <strong>{item.ultimateLaunch}</strong>
                                    <s>{item.ultimateOriginal}</s>
                                  </span>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        );
                      }

                      const isUltimateExtra = item.basic === null;

                      return (
                        <div key={item.feature} className="cmp-m-card">
                          <div className="cmp-m-feat-row">
                            <span className="cmp-m-feat">{item.feature}</span>
                            {isUltimateExtra ? (
                              <span className="cmp-extra-chip">Tambahan Ultimate</span>
                            ) : null}
                          </div>

                          <div
                            className={`cmp-m-cols${mobileTab !== 'compare' ? ' is-single' : ''}`}
                          >
                            {mobileTab !== 'ultimate' ? (
                              <div
                                className={`cmp-m-col is-basic${isUltimateExtra ? ' is-empty' : ''}`}
                              >
                                <span className="cmp-m-col-label">Basic</span>
                                <div className="cmp-cell-content">
                                  {isUltimateExtra ? (
                                    <>
                                      <span className="cmp-ico is-none" aria-hidden="true">
                                        <Minus size={13} strokeWidth={2.5} />
                                      </span>
                                      <span className="cmp-muted">Tiada</span>
                                    </>
                                  ) : (
                                    <>
                                      <span className="cmp-ico is-basic" aria-hidden="true">
                                        <Check size={13} strokeWidth={2.75} />
                                      </span>
                                      <span>{item.basic}</span>
                                    </>
                                  )}
                                </div>
                              </div>
                            ) : null}

                            {mobileTab !== 'basic' ? (
                              <div
                                className={`cmp-m-col is-ultimate${isUltimateExtra ? ' is-extra' : ''}`}
                              >
                                <span className="cmp-m-col-label">Ultimate</span>
                                <div className="cmp-cell-content">
                                  <span
                                    className={`cmp-ico ${isUltimateExtra ? 'is-extra' : 'is-ultimate'}`}
                                    aria-hidden="true"
                                  >
                                    {isUltimateExtra ? (
                                      <Plus size={13} strokeWidth={2.75} />
                                    ) : (
                                      <Check size={13} strokeWidth={2.75} />
                                    )}
                                  </span>
                                  <span>{item.ultimate}</span>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cmp-m-ctas">
            <a
              className="btn btn-ghost btn-ghost-charcoal btn-block"
              href={basicWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Basic · {SITE_CONFIG.prices.basic.launch}
            </a>
            <a
              className="btn btn-gold btn-block"
              href={ultimateWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Ultimate · {SITE_CONFIG.prices.ultimate.launch}
            </a>
          </div>
          </div>
        </Reveal>

        <div className="cmp-legend">
          <span>
            <span className="cmp-ico is-basic" aria-hidden="true">
              <Check size={12} strokeWidth={2.75} />
            </span>
            Tersedia dalam pakej
          </span>
          <span>
            <span className="cmp-ico is-extra" aria-hidden="true">
              <Plus size={12} strokeWidth={2.75} />
            </span>
            Tambahan khas Ultimate
          </span>
          <span>
            <span className="cmp-ico is-none" aria-hidden="true">
              <Minus size={12} strokeWidth={2.5} />
            </span>
            Tiada dalam pakej ini
          </span>
        </div>
      </div>
    </section>
  );
}

function GroupRows({ group }: { group: GroupedComparison }) {
  return (
    <>
      <tr className="cmp-group-row">
        <td colSpan={3}>
          <div className="cmp-group-inner">
            <span>{group.label}</span>
            <span className="cmp-group-count">{group.items.length} item</span>
          </div>
        </td>
      </tr>

      {group.items.map((item) => {
        if (item.type === 'price') {
          return (
            <tr key={item.feature} className="cmp-row cmp-row-price">
              <th scope="row" className="cmp-feat-cell">
                {item.feature}
              </th>
              <td className="cmp-basic-cell">
                <span className="cmp-price-inline">
                  <strong>{item.basicLaunch}</strong>
                  <s>{item.basicOriginal}</s>
                </span>
              </td>
              <td className="cmp-ultimate-cell">
                <span className="cmp-price-inline">
                  <strong>{item.ultimateLaunch}</strong>
                  <s>{item.ultimateOriginal}</s>
                </span>
              </td>
            </tr>
          );
        }

        const isUltimateExtra = item.basic === null;

        return (
          <tr key={item.feature} className="cmp-row">
            <th scope="row" className="cmp-feat-cell">
              <span className="cmp-feat-name">{item.feature}</span>
              {isUltimateExtra ? (
                <span className="cmp-extra-chip">Tambahan Ultimate</span>
              ) : null}
            </th>
            <td className="cmp-basic-cell">
              <div className="cmp-cell-content">
                {isUltimateExtra ? (
                  <>
                    <span className="cmp-ico is-none" aria-hidden="true">
                      <Minus size={13} strokeWidth={2.5} />
                    </span>
                    <span className="cmp-muted">Tiada</span>
                  </>
                ) : (
                  <>
                    <span className="cmp-ico is-basic" aria-hidden="true">
                      <Check size={13} strokeWidth={2.75} />
                    </span>
                    <span>{item.basic}</span>
                  </>
                )}
              </div>
            </td>
            <td className={`cmp-ultimate-cell${isUltimateExtra ? ' is-extra-cell' : ''}`}>
              <div className="cmp-cell-content">
                <span
                  className={`cmp-ico ${isUltimateExtra ? 'is-extra' : 'is-ultimate'}`}
                  aria-hidden="true"
                >
                  {isUltimateExtra ? (
                    <Plus size={13} strokeWidth={2.75} />
                  ) : (
                    <Check size={13} strokeWidth={2.75} />
                  )}
                </span>
                <span>{item.ultimate}</span>
              </div>
            </td>
          </tr>
        );
      })}
    </>
  );
}
