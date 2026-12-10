class Api {
  constructor(url, headers) {
    this._url = url
    this._headers = headers
  }

  getCompanyList(setList, setPanels, setError, arg) {
    return fetch(
      `/web_api/panels/`,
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
      .then(() => {
        fetch(
          `/web_api/company${arg}`,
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
      })
    }

  getDetailCompany(setCard, setError, company_id) {
    return fetch(
      `/web_api/company/${company_id}/`,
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

  getEventsCompany(setEvents, setError, setLoading, arg) {
    return fetch(
      `/web_api/events${arg}`,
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
      .then(() => setLoading(false))
      .then((error) => setError(error));
  }
  getGroupResponse(setGroupResponse, setError, arg) {
    return fetch(
      `/web_api/groupresponse${arg}`,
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
      .then((data) => setGroupResponse(data))
      .then((error) => setError(error));
  }

  getZones(setZones, setError, arg) {
    return fetch(
      `/web_api/zones${arg}`,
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
      .then((data) => setZones(data))
      .then((error) => setError(error));
  }

  getResponsibles(setResponsibles, setError, arg) {
    return fetch(
      `/web_api/responsibles${arg}`,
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
      .then((data) => setResponsibles(data))
      .then((error) => setError(error));
  }

  getPictures(setPictures, setError, group) {
    return fetch(
      `/web_api/groups/${group}/`,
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
      .then((data) => setPictures(data))
      .then((error) => setError(error));
  }
}
export default new Api(process.env.API_URL || 'http://localhost', { 'content-type': 'application/json' });
