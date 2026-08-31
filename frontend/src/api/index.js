class Api {
  constructor(url, headers) {
    this._url = url
    this._headers = headers
  }

  getCompanyList(setList, setPanels, setError, arg) {
    return fetch(
      `/phoenix/company${arg}`,
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setList(data))
      .then((error) => setError(error))
      .then(() => {
        fetch(
          `/phoenix/panels${arg}`,
          {
            method: 'GET',
          })
          .then((response) => {
            if (response.ok) {
              return response;
            }
            throw new Error(`${response.status} - ${response.statusText}`)
          })
          .then((response) => response.json())
          .then((data) => setPanels(data))
          .then((error) => setError(error))
      })
    }

  getGroupsCompanyList(setList, setError, company_id) {
    return fetch(
      `/phoenix/company/groups/${company_id}/`,
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setList(data))
      .then((error) => setError(error));
    }

  getDetailCompany(setCard, setError, company_id) {
    return fetch(
      `/phoenix/company/detail/${company_id}/`,
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setCard(data))
      .then((error) => setError(error));
  }

  getDetailGroup(setGroup, setError, group_id) {
    return fetch(
      `/phoenix/company/groupdetail/${group_id}/`,
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setGroup(data))
      .then((error) => setError(error));
  }

  getEventsCompany(setEvents, setError, arg) {
    return fetch(
      `/phoenix/events/${arg}`,
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setEvents(data))
      .then((error) => setError(error));
  }

  getResponseTeam(setTeams, setError) {
    return fetch(
      '/phoenix/rrteams/',
      {
        method: 'GET',
      })
      .then((response) => {
        if (response.ok) {
          return response;
        }
        throw new Error(`${response.status} - ${response.statusText}`)
      })
      .then((response) => response.json())
      .then((data) => setTeams(data))
      .then((error) => setError(error));
    }
}

export default new Api(process.env.API_URL || 'http://localhost', { 'content-type': 'application/json' });
