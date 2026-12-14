import assert from 'node:assert/strict';
import test from 'node:test';
import { electionAccess } from '../src/utils/election-access.mjs';

const gold = { election_id: 1, is_gold_member: true };
const individual = { election_id: 1, is_gold_member: false };

test('open nominations allow new applications', () => {
  const access = electionAccess({ id: 1, status: 'NominationsOpen' });
  assert.ok(access.nominationsOpen && access.canEdit);
});

for (const status of ['ElectionUpComing', 'ElectionOpen']) {
  test(status + ' keeps the election visible and editing limited to current Gold nominees', () => {
    const election = { id: 1, status };
    for (const profile of [undefined, individual, gold, { ...gold, election_id: 2 }]) {
      const access = electionAccess(election, profile);
      assert.equal(access.active, true);
      assert.equal(access.voting, status === 'ElectionOpen');
      assert.equal(access.nominationsOpen, false);
      assert.equal(access.canEdit, profile === gold);
    }
  });
}
test('closed and missing elections never enable actions', () => {
  for (const election of [null, { id: 1, status: 'Closed' }]) {
    const access = electionAccess(election, gold);
    assert.ok(!access.active && !access.canEdit && !access.nominationsOpen);
  }
});
