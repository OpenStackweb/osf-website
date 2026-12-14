import { electionAccess } from '../utils/election-access.mjs';
import useElectionProfile from '../utils/use-election-profile';
import React from "react"
import { connect } from 'react-redux'
import Layout from '../components/Layout'
import TopBar from "../components/TopBar";
import NavbarV2 from "../components/NavbarV2";
import Header from "../components/Header";
import SEO from "../components/SEO";
import CandidateForm from "../components/CandidateForm";
import 'openstack-uicore-foundation/lib/css/components/index.css';
import { AjaxLoader } from "openstack-uicore-foundation/lib/components";
import { updateCandidateProfile, getElectionStatus } from "../actions/election-actions";
import { getElectionMemberProfile } from "../actions/member-actions";


export const CandidatePageTemplate = ({
    isLoggedUser,
    loading,
    updateCandidateProfile,
    currentMember,
    electionStatus
}) => {

    const { canEdit } = electionAccess(electionStatus, currentMember?.candidate_profile);
    const onCandidateApplicationSubmit = (application) => {
        updateCandidateProfile(application);
    }

    return (
        <div>
            <div className="wrapper project-background candidate-form-hero">
                <TopBar />
                <NavbarV2 isLoggedUser={isLoggedUser} />
                <Header title="Candidate Application" subTitle={electionStatus?.name} />
                {canEdit && <p className="candidate-form-disclaimer">All fields below are required.</p>}
            </div>
            <AjaxLoader show={loading} size={120} />
            <main className="main">
                <div className="content">
                    <section className="section about-s1-main">
                        <div className="container about-s1-container">
                            <div className="columns">
                                <div className="column">
                                    {canEdit ?
                                        <>
                                            <hr />
                                            <CandidateForm
                                                electionStatus={electionStatus}
                                                currentMember={currentMember}
                                                saveCandidateProfile={onCandidateApplicationSubmit} />
                                        </> : <p>Candidate applications are closed for your account.</p>
                                    }
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}

const CandidatePage = ({
    isLoggedUser,
    loading,
    updateCandidateProfile,
    currentMember,
    getElectionMemberProfile,
    getElectionStatus,
}) => {

    const result = useElectionProfile(currentMember?.id, getElectionStatus, getElectionMemberProfile);
    if (!result) return <Layout><p role="status">Loading election…</p></Layout>;
    if (result.error) return <Layout><p role="alert">Could not load election details. Please reload the page.</p></Layout>;

    return (
        <Layout>
            <SEO />
            <CandidatePageTemplate
                isLoggedUser={isLoggedUser}
                loading={loading}
                electionStatus={result.election}
                currentMember={result.profile}
                updateCandidateProfile={updateCandidateProfile}
            />
        </Layout>
    )
}

export default connect(state => ({
    isLoggedUser: state.loggedUserState.isLoggedUser,
    currentMember: state.loggedUserState.member,
    loading: state.electionState.loading,
}),
    {
        updateCandidateProfile,
        getElectionStatus,
        getElectionMemberProfile
    })(CandidatePage)
