import { parseBrief, buildDraft, createDelivery, getDelivery, listByOwner, ownerAccount } from '../lib/trato.mjs';

const brief = 'le hice la identidad visual a Café La Casona por 800 USDC, 60/40 con la ilustradora, entrego el 20';
const parsed = parseBrief(brief);
console.log('PARSED', JSON.stringify(parsed, null, 2));

const draft = buildDraft({ ...parsed, source: 'agent', title: parsed.title || 'Identidad visual - Café La Casona' });
console.log('DRAFT', JSON.stringify({ id: draft.draft_id, price: draft.price_usdc, hash: draft.metadata_hash, splits: draft.splits, warnings: draft.warnings }, null, 2));

const created = await createDelivery(draft.draft_id, { confirm: true });
console.log('CREATED', JSON.stringify(created, null, 2));

const onchain = await getDelivery(created.delivery_id);
console.log('ONCHAIN', JSON.stringify(onchain, null, 2));
console.log('HASH MATCH', onchain.metadata_hash === draft.metadata_hash);

const ids = await listByOwner(ownerAccount().public_key);
console.log('LIST_BY_OWNER', ids);
