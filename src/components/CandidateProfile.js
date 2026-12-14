import React from 'react'
import { electionAccess } from '../utils/election-access.mjs'
import LinkComponent from './LinkComponent';

import { navigate } from "gatsby"
import moment from 'moment-timezone';

const CandidateProfile = ({ electionProfile, electionStatus }) => {

    const candidate = electionProfile.candidate_profile;
    const { active, nominationsOpen, voting, gold, canEdit } = electionAccess(electionStatus, candidate);
    const count = electionProfile.election_applications?.length || 0;
    if (!active) return <p>There is no current election.</p>;

    const handleElectionDetails = () => {
        navigate('/election/')
    }

    const handleAcceptNomination = () => {
        navigate('/a/profile/candidate')
    }

    const handleSeeNominations = () => {
        navigate('/election/candidates')
    }

    const handleNominateMember = () => {
        navigate('/a/community/members')
    }


    return (
        <div className="candidate-profile-wrapper">
            <div className="candidate-profile-header">
                <span>The current election is the <LinkComponent href="/election">{electionStatus?.name}</LinkComponent>. </span>
                <button className="" onClick={() => handleElectionDetails()}>Election Details</button>
            </div>
            <hr />
            <div className="candidate-profile-section">
                <h4>Your Status As A Candidate</h4>

                {!nominationsOpen && (
                    <p>
                        Nominations are closed. {voting ? 'Voting is open' : 'Voting opens'}{' '}
                        {voting ? 'until' : 'on'} {moment.unix(voting ? electionStatus.closes : electionStatus.opens).utc().format('D MMMM YYYY, HH:mm [UTC]')}.
                    </p>
                )}
                {gold ? (
                    <p>You are a Gold member nominee for this election.</p>
                ) : (
                    <p>You have received {count} {count === 1 ? 'nomination' : 'nominations'} for this election.
                        {nominationsOpen && ' A completed application and ' + electionStatus.nominations_limit + ' nominations are required to appear on the ballot.'}
                    </p>
                )}
                {canEdit && !gold && !nominationsOpen && (
                    <p>
                        Applications are open until {moment.unix(electionStatus.nomination_application_deadline).utc().format('D MMMM YYYY, HH:mm [UTC]')}.
                        {' '}If you are applying as a Gold candidate, notify your Foundation contact after saving your application.
                    </p>
                )}
                {canEdit && (
                    <button onClick={handleAcceptNomination}>
                        {candidate?.has_accepted_nomination ? 'Edit Candidate Application' : count ? 'Accept Nomination' : 'Fill Out Application'}
                    </button>
                )}
            </div>
            <hr />
            <div className="candidate-profile-section">
                <h4>Your Candidate Nominations</h4>
                {electionProfile.election_nominations?.length > 0 ?
                    <>
                        <span>These are the OpenInfra Foundation Individual Members you have nominated in this election.</span>
                        <ul>
                            {electionProfile.election_nominations.map((nomination, index) => {
                                return (
                                    <li key={`aplication-${index}`}>
                                        You nominated <b>{`${nomination.candidate.first_name} ${nomination.candidate.last_name}`}</b> on {moment(nomination.last_edited * 1000).format('MMMM DD, YYYY')} at {moment(nomination.last_edited * 1000).format('hh:mm A')}
                                    </li>
                                )
                            })}
                        </ul>
                    </>
                    :
                    <span>You have not nominated any candidates for this election.</span>
                }
                <button className="" onClick={() => handleSeeNominations()}>See The Current Nominations</button>
                {nominationsOpen &&
                    <button className="" onClick={() => handleNominateMember()}>Nominate a Member</button>
                }
            </div>
        </div>
    )
}

export default CandidateProfile