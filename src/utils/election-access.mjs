// Match the Summit API's election states. The API still authorizes every write.
export function electionAccess(election, candidate) {
  const status = election?.status;
  const nominationsOpen = status === 'NominationsOpen';
  const voting = status === 'ElectionOpen';
  const upcoming = status === 'ElectionUpComing';
  const active = nominationsOpen || upcoming || voting;
  const gold = candidate?.is_gold_member === true && candidate.election_id === election?.id;
  return {
    active,
    nominationsOpen,
    voting,
    gold,
    canEdit: nominationsOpen || (active && gold),
  };
}
