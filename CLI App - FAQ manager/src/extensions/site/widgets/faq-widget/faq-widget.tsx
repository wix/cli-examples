import React, { type FC, useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import reactToWebComponent from 'react-to-webcomponent';
import { window as wixWindow } from '@wix/site-window';
import { items } from '@wix/data';
import { faqItemsCollectionId } from '../../../backend/data-collections/faq';

interface FaqItemData {
  _id: string;
  set: string;
  question: string;
  answer: string;
  order: number;
  isPublished: boolean;
}

interface WidgetProps {
  faqSetId?: string;
}

const SAMPLE_ITEMS: FaqItemData[] = [
  { _id: '1', set: '', question: 'How do I getttt started?', answer: 'Click the button above to begin your journey.', order: 0, isPublished: true },
  { _id: '2', set: '', question: 'Where can I find help?', answer: 'Check our support center or contact us directly.', order: 1, isPublished: true },
  { _id: '3', set: '', question: 'What are the payment options?', answer: 'We accept credit cards, PayPal, and bank transfer.', order: 2, isPublished: true },
];

const FaqWidget: FC<WidgetProps> = ({ faqSetId }) => {
  const [faqItems, setFaqItems] = useState<FaqItemData[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditor, setIsEditor] = useState(false);

  const toggleExpanded = useCallback((id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  }, []);

  useEffect(() => {
    const loadData = async () => {
      let mode: string = 'Site';
      try {
        mode = await wixWindow.viewMode();
      } catch {
        mode = 'Editor';
      }

      if (mode === 'Editor') {
        setIsEditor(true);
        setFaqItems(SAMPLE_ITEMS);
        setExpandedId(SAMPLE_ITEMS[0]?._id ?? null);
        return;
      }

      setIsEditor(false);

      if (!faqSetId || !faqSetId.trim()) {
        setFaqItems([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const result = await items
          .query(faqItemsCollectionId)
          .eq('set', faqSetId)
          .eq('isPublished', true)
          .ascending('order')
          .limit(100)
          .find();
        const loaded = ((result as any)?.items ?? []) as FaqItemData[];
        setFaqItems(loaded);
        setExpandedId(loaded[0]?._id ?? null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load FAQ');
        setFaqItems([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [faqSetId]);

  const displayItems = isEditor ? SAMPLE_ITEMS : faqItems;

  const styles = {
    wrapper: {
      width: '100%',
      maxWidth: '800px',
      margin: '0 auto',
      padding: 'clamp(16px, 4vw, 32px)',
      fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      boxSizing: 'border-box' as const,
    },
    title: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      fontWeight: 600,
      color: '#1a1a2e',
      marginBottom: 'clamp(16px, 3vw, 24px)',
      letterSpacing: '-0.02em',
    },
    item: {
      borderBottom: '1px solid #e8e8ed',
      overflow: 'hidden' as const,
    },
    question: {
      display: 'flex' as const,
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      padding: 'clamp(14px, 3vw, 18px) 0',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)',
      fontWeight: 500,
      color: '#1a1a2e',
      textAlign: 'left' as const,
      fontFamily: 'inherit',
      transition: 'color 0.2s ease',
    },
    chevron: {
      flexShrink: 0,
      marginLeft: '12px',
      width: '20px',
      height: '20px',
      transition: 'transform 0.25s ease',
    },
    answer: {
      maxHeight: 0,
      overflow: 'hidden' as const,
      transition: 'max-height 0.35s ease-out',
    },
    answerExpanded: {
      maxHeight: '500px',
      transition: 'max-height 0.4s ease-in',
    },
    answerInner: {
      padding: '0 0 clamp(16px, 3vw, 24px) 0',
      fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
      lineHeight: 1.6,
      color: '#4b5563',
    },
    empty: {
      padding: '32px 0',
      textAlign: 'center' as const,
      color: '#6b7280',
      fontSize: '1rem',
    },
    loading: {
      padding: '32px 0',
      textAlign: 'center' as const,
      color: '#6b7280',
      fontSize: '1rem',
    },
    error: {
      padding: '24px',
      background: '#fef2f2',
      color: '#b91c1c',
      borderRadius: '8px',
      fontSize: '0.95rem',
    },
    noSet: {
      padding: '32px 24px',
      textAlign: 'center' as const,
      color: '#6b7280',
      fontSize: '1rem',
      background: '#f9fafb',
      borderRadius: '12px',
      border: '1px dashed #d1d5db',
    },
    editorNotice: {
      padding: '12px 16px',
      marginBottom: '16px',
      background: '#eef2ff',
      border: '1px solid #c7d2fe',
      borderRadius: '8px',
      color: '#4338ca',
      fontSize: '0.85rem',
      lineHeight: 1.5,
      textAlign: 'center' as const,
    },
  };

  if (!faqSetId?.trim() && !isEditor) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.noSet}>
          Select an FAQ set in the widget settings to display questions and answers.
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.loading}>Loading FAQ...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.error}>{error}</div>
      </div>
    );
  }

  if (displayItems.length === 0) {
    return (
      <div style={styles.wrapper}>
        <h2 style={styles.title}>FAQ</h2>
        <div style={styles.empty}>
          No published questions yet. Add items in the FAQ Manager.
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>FAQ</h2>
      {isEditor && (
        <div style={styles.editorNotice}>
          This is an example FAQ. To display your own, select an FAQ set from the settings panel.
        </div>
      )}
      {displayItems.map((item) => {
        const isExpanded = expandedId === item._id;
        return (
          <div key={item._id} style={styles.item}>
            <button
              type="button"
              style={styles.question}
              onClick={() => toggleExpanded(item._id)}
              aria-expanded={isExpanded}
              aria-controls={`faq-answer-${item._id}`}
              id={`faq-question-${item._id}`}
            >
              <span>{item.question}</span>
              <svg
                style={{
                  ...styles.chevron,
                  transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                }}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
            <div
              id={`faq-answer-${item._id}`}
              role="region"
              aria-labelledby={`faq-question-${item._id}`}
              style={{
                ...styles.answer,
                ...(isExpanded ? styles.answerExpanded : {}),
              }}
            >
              <div
                style={styles.answerInner}
                dangerouslySetInnerHTML={{ __html: item.answer }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

const customElement = reactToWebComponent(FaqWidget, React, ReactDOM, {
  props: {
    faqSetId: 'string',
  },
});

export default customElement;
