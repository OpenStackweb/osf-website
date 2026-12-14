// Match the Summit API's election states. The API still authorizes every write.
export function electionAccess(election, candidate, now = Math.floor(Date.now() / 1000)) {
  const status = election?.status;
  const nominationsOpen = status === 'NominationsOpen';
  const voting = status === 'ElectionOpen';
  const upcoming = status === 'ElectionUpComing';
  const active = nominationsOpen || upcoming || voting;
  // Members can apply before staff designate them as Gold nominees.
  const applicationsOpen = nominationsOpen || (
    upcoming &&
    Number.isFinite(election.nomination_opens) &&
    now >= election.nomination_opens &&
    now < election.nomination_application_deadline
  );
  const gold = candidate?.is_gold_member === true && candidate.election_id === election?.id;
  return {
    active,
    nominationsOpen,
    voting,
    gold,
    canEdit: applicationsOpen || (active && gold),
  };
}
