import type { APIRoute } from 'astro';
import { auth } from '@wix/essentials';
import { items } from '@wix/data';
import { faqItemsCollectionId } from '../../../extensions/backend/data-collections/faq';

export const PUT: APIRoute = async ({ params, request }) => {
  try {
    const { id } = params;
    if (!id) {
      return new Response(JSON.stringify({ error: 'ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const body = await request.json();
    const { set, question, answer, order, isPublished } = body;
    const data: { _id: string;[key: string]: unknown } = { _id: id };

    if (set !== undefined) data.set = set;
    if (question !== undefined) data.question = question;
    if (answer !== undefined) data.answer = answer;
    if (order !== undefined) data.order = order;
    if (isPublished !== undefined) data.isPublished = isPublished;

    const result = await auth.elevate(items.update)(faqItemsCollectionId, data);

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to update FAQ item' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

export const DELETE: APIRoute = async ({ params }) => {
  try {
    const { id } = params;
    if (!id) {
      return new Response(JSON.stringify({ error: 'ID is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    await auth.elevate(items.remove)(faqItemsCollectionId, id);

    return new Response(null, { status: 204 });
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to delete FAQ item' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
