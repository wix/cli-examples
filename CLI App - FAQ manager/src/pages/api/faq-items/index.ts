import type { APIRoute } from 'astro';
import { auth } from '@wix/essentials';
import { items } from '@wix/data';
import { faqItemsCollectionId } from '../../../extensions/backend/data-collections/faq';

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  try {
    let query = auth.elevate(items.query)(faqItemsCollectionId).limit(1000);

    const setId = url.searchParams.get('set');
    if (setId) {
      query = query.eq('set', setId);
    }

    const publishedOnly = url.searchParams.get('published') === 'true';
    if (publishedOnly) {
      query = query.eq('isPublished', true);
    }

    query = query.ascending('order');

    const result = await query.find();
    const faqItems = Array.isArray(result)
      ? result
      : (result as any)?.items || [];

    return new Response(JSON.stringify({ items: faqItems }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to fetch FAQ items' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { set, question, answer, order, isPublished } = body;

    if (!set) {
      return new Response(
        JSON.stringify({ error: 'FAQ set reference is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const safeQuestion = typeof question === 'string' ? question.trim() : '';
    const result = await auth.elevate(items.insert)(faqItemsCollectionId, {
      set,
      question: safeQuestion,
      answer: answer || '',
      order: typeof order === 'number' ? order : 0,
      isPublished: !!isPublished,
    });

    return new Response(JSON.stringify(result), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to create FAQ item' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
