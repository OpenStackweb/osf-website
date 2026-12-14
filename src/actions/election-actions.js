import { navigate } from "gatsby-link";
import {
  postRequest,
  getRequest,
  putRequest,
  createAction,
  stopLoading,
  startLoading,
  authErrorHandler
} from "openstack-uicore-foundation/lib/utils/actions";
import {updateUserInfo} from "openstack-uicore-foundation/lib/security/actions";
import { authPromiseReject, getAccessTokenSafely} from "../utils/security";

import Swal from "sweetalert2";

export const GET_ELECTIONS_STATUS = 'GET_ELECTIONS_STATUS';
export const GET_CANDIDATES = 'GET_CANDIDATES';
export const GET_GOLD_CANDIDATES = 'GET_GOLD_CANDIDATES';
export const NOMINATE_MEMBER = 'NOMINATE_MEMBER';
export const NOMINATE_MEMBER_SUCCESS = 'NOMINATE_MEMBER_SUCCESS';
export const NOMINATE_MEMBER_ERROR = 'NOMINATE_MEMBER_ERROR';
export const UPDATE_CANDIDATE_PROFILE = 'UPDATE_CANDIDATE_PROFILE';

export const getElectionStatus = () => (dispatch, getState) => {

  dispatch(startLoading());

  return getRequest(
    null,
    createAction(GET_ELECTIONS_STATUS),
    `${window.API_BASE_URL}/api/public/v1/elections/current`,
    null
  )({})(dispatch)
    .then(({ response }) => {
      dispatch(stopLoading());
      return response;
    })
    .catch((e) => {
      dispatch(stopLoading());
      console.log(e);
    });
}

export const getCandidates = () => (dispatch, getState) => {

  dispatch(startLoading());

  const params = {
    page: 1,
    per_page: 100,
    order: '+first_name,+last_name',
    expand: 'member, member.election_applications, member.election_applications.nominator',
    fields: 'member.election_applications.nominator.first_name, member.election_applications.nominator.last_name'
  }

  return getRequest(
    null,
    createAction(GET_CANDIDATES),
    `${window.API_BASE_URL}/api/public/v1/elections/current/candidates`,
    null
  )(params)(dispatch)
    .then(() => dispatch(stopLoading()))
    .catch((e) => {
      dispatch(stopLoading());
      console.log(e);
    });
}

export const getGoldCandidates = () => (dispatch, getState) => {

  dispatch(startLoading());

  const params = {
    page: 1,
    per_page: 100,
    order: '+first_name,+last_name',
    expand: 'member',
  }

  return getRequest(
    null,
    createAction(GET_GOLD_CANDIDATES),
    `${window.API_BASE_URL}/api/public/v1/elections/current/candidates/gold`,
    null
  )(params)(dispatch)
    .then(() => dispatch(stopLoading()))
    .catch((e) => {
      dispatch(stopLoading());
      console.log(e);
    });
}

export const nominateMember = (candidate_id) => async (dispatch, getState) => {
  const { loggedUserState: { member } } = getState();
  const accessToken = await getAccessTokenSafely();
  if (!accessToken) return authPromiseReject();

  dispatch(startLoading());

  let params = {
    access_token: accessToken,
    expand: 'candidate, nominator',
    fields: 'candidate.first_name, candidate.last_name, nominator.first_name, nominator.last_name'
  };

  return postRequest(
    createAction(NOMINATE_MEMBER),
    createAction(NOMINATE_MEMBER_SUCCESS),
    `${window.API_BASE_URL}/api/v1/elections/current/candidates/${candidate_id}`,
    null,
    authErrorHandler
  )(params)(dispatch)
    .then((payload) => {
      let {response} = payload
      const updatedProfile = { ...member, election_nominations: [...(member.election_nominations || []), response] };
      dispatch(updateUserInfo(updatedProfile));
    })
    .catch((e) => {
      let body = {};
      try { body = JSON.parse(e?.res?.text || '{}'); } catch (_) {}
      const errorMessage = {
        message: body.errors?.[0] || body.error_description || 'We could not confirm the result. Check your nominations before trying again.',
        status: e?.res?.statusCode
      };
      dispatch(createAction(NOMINATE_MEMBER_ERROR)(errorMessage));
    })
    .finally(() => dispatch(stopLoading()));
}

export const updateCandidateProfile = (profile) => async (dispatch, getState) => {
  const { loggedUserState: { member } } = getState();
  const accessToken = await getAccessTokenSafely();

  if (!accessToken) return authPromiseReject();

  dispatch(startLoading());

  let params = {
    access_token: accessToken,
    expand:'candidate_profile',
  };

  putRequest(
    null,
    createAction(UPDATE_CANDIDATE_PROFILE),
    `${window.API_BASE_URL}/api/v1/elections/current/candidates/me`,
    profile,
    authErrorHandler
  )(params)(dispatch)
    .then((payload) => {
      const {response: updatedMember} = payload;
      const {candidate_profile:updatedCandidateProfile} = updatedMember;
      dispatch(stopLoading());
      Swal.fire({
        title: "Success",
        text: "Your candidate application has been saved.",
        type: "success",
      }).then((result) => {
        if (result.value) {
          const updatedProfile = { ...member, candidate_profile: { ...member.candidate_profile, ...updatedCandidateProfile } };
          dispatch(updateUserInfo(updatedProfile));
          navigate('/a/profile/elections')
        }
      });
    })
    .catch((err) => {
      console.log('error', err);
      dispatch(stopLoading());
    });

}
