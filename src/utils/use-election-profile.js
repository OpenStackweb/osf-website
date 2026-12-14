import { useEffect, useState } from 'react';

// The form takes its initial answers only once. Wait for this member's
// expanded profile before mounting it, including on a direct page load.
export default function useElectionProfile(memberId, getElectionStatus, getElectionMemberProfile) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!memberId) return;
    let cancelled = false;
    setResult(null);
    Promise.all([
      getElectionStatus(),
      getElectionMemberProfile(
        memberId,
        'candidate_profile,election_applications,election_nominations,election_nominations.candidate',
        'election_nominations.candidate.first_name,election_nominations.candidate.last_name',
        'election_applications.nominator.none,election_nominations.candidate.none'
      ),
    ]).then(([election, profile]) => {
      if (cancelled) return;
      const candidate = profile?.candidate_profile;
      if (!election || !profile || Number(profile.id) !== Number(memberId) ||
          (profile.candidate_profile_id && !candidate) ||
          (candidate && candidate.election_id !== election.id)) {
        setResult({ memberId, error: true });
        return;
      }
      setResult({ memberId, election, profile });
    }).catch(() => {
      if (!cancelled) setResult({ memberId, error: true });
    });
    return () => { cancelled = true; };
  }, [memberId, getElectionStatus, getElectionMemberProfile]);
  return result?.memberId === memberId ? result : null;
}
