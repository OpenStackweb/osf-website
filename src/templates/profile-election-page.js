import useElectionProfile from '../utils/use-election-profile';
import React, { useEffect } from "react"
import { connect } from 'react-redux'
import { navigate } from "gatsby"
import Layout from '../components/Layout'
import TopBar from "../components/TopBar";
import NavbarV2 from "../components/NavbarV2";
import Header from "../components/Header";
import SEO from "../components/SEO";
import CandidateProfile from "../components/CandidateProfile"
import 'openstack-uicore-foundation/lib/css/components/index.css';
import { getElectionMemberProfile } from '../actions/member-actions';
import { getElectionStatus } from "../actions/election-actions";

import ProfileSubNav from "../components/ProfileSubNav";
import { MEMBERSHIP_TYPE_NONE } from "../actions/user-actions";

export const ProfileElectionPageTemplate = ({
    currentMember,
    isLoggedUser,
    location,
    electionStatus,
}) => {

    return (
        <div>
            <div className="wrapper project-background">
                <TopBar />
                <NavbarV2 isLoggedUser={isLoggedUser} />
                <ProfileSubNav activePage='profile-election' pageName='Elections' />
                <Header title="Profile" subTitle="Elections" />
            </div>

            <main className="main">
                <div className="content">
                    <section className="section about-s1-main">
                        <div className="container about-s1-container">
                            <div className="columns">
                                <div className="column">
                                    <CandidateProfile electionStatus={electionStatus} electionProfile={currentMember} />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}

const ProfileElectionPage = ({
    currentMember,
    isLoggedUser,
    location,
    initialMembershipType,
    getElectionMemberProfile,
    getElectionStatus,
}) => {

    useEffect(() => {
        if (initialMembershipType === MEMBERSHIP_TYPE_NONE) {
            navigate('/a/profile?membership_type=foundation');
        }
    }, [initialMembershipType]);

    const result = useElectionProfile(currentMember?.id, getElectionStatus, getElectionMemberProfile);
    if (!result) return <Layout><p role="status">Loading election…</p></Layout>;
    if (result.error) return <Layout><p role="alert">Could not load election details. Please reload the page.</p></Layout>;

    return (
        <Layout>
            <SEO />
            <ProfileElectionPageTemplate
                currentMember={result.profile}
                location={location}
                isLoggedUser={isLoggedUser}
                electionStatus={result.election}
            />
        </Layout>
    )
}

export default connect(state => ({
    isLoggedUser: state.loggedUserState.isLoggedUser,
    initialMembershipType: state.userState.currentMembershipType,
    currentMember: state.loggedUserState.member,
}),
    {
        getElectionMemberProfile,
        getElectionStatus,
    })(ProfileElectionPage)
