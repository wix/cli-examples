import type { APIRoute } from 'astro';
import { auth } from '@wix/essentials';
import { items } from '@wix/data';
import { faqItemsCollectionId, faqSetsCollectionId } from '../../../extensions/backend/data-collections/faq';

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
    const { name } = body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return new Response(
        JSON.stringify({ error: 'Set name is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const result = await auth.elevate(items.update)(faqSetsCollectionId, {
      _id: id,
      name: name.trim(),
    });

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('[API] PUT /api/faq-sets error:', err);
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to update FAQ set' }),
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

    const childItems = await auth
      .elevate(items.query)(faqItemsCollectionId)
      .eq('set', id)
      .limit(1000)
      .find();

    const children = Array.isArray(childItems)
      ? childItems
      : (childItems as any)?.items || [];

    if (children.length > 0) {
      const childIds = children.map((c: any) => c._id as string);
      await auth.elevate(items.bulkRemove)(faqItemsCollectionId, childIds);
    }

    await auth.elevate(items.remove)(faqSetsCollectionId, id);

    return new Response(null, { status: 204 });
  } catch (err: any) {
    console.error('[API] DELETE /api/faq-sets error:', err);
    return new Response(
      JSON.stringify({ error: err?.message || 'Failed to delete FAQ set' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
