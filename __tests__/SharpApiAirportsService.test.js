const { SharpApiAirportsService } = require('../src');
const { version } = require('../package.json');

const jfk = { id: '1ef266df-2422-6f44-aae4-06bb2780ed98', iata: 'JFK', icao: 'KJFK', name: 'John F Kennedy International Airport' };

function mockService(responseBody) {
  const service = new SharpApiAirportsService('test-api-key');
  const response = { data: responseBody };
  const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);
  return { service, response, makeRequest };
}

describe('SharpApiAirportsService', () => {
  test('getAirports sends no filters by default', async () => {
    const { service, response, makeRequest } = mockService({ data: [jfk], links: {}, meta: { total: 1 } });

    await expect(service.getAirports()).resolves.toBe(response);
    expect(makeRequest).toHaveBeenCalledWith('GET', '/airports', {});
  });

  test('getAirports passes the filters as query parameters', async () => {
    const { service, makeRequest } = mockService({ data: [jfk], links: {}, meta: { total: 1 } });
    const filters = { page: 2, per_page: 50, country: 'US', city: 'New York', name: 'Kennedy', timezone: 'America/New_York', iata_assigned: 1 };

    await service.getAirports(filters);

    expect(makeRequest).toHaveBeenCalledWith('GET', '/airports', filters);
  });

  test.each([
    ['getAirportByUuid', jfk.id, `/airports/${jfk.id}`],
    ['getAirportByIata', 'JFK', '/airports/iata/JFK'],
    ['getAirportByIcao', 'KJFK', '/airports/icao/KJFK'],
    ['getAirportByLid', 'JFK', '/airports/lid/JFK'],
  ])('%s requests %s', async (method, code, path) => {
    const { service, response, makeRequest } = mockService({ data: jfk });

    await expect(service[method](code)).resolves.toBe(response);
    expect(makeRequest).toHaveBeenCalledWith('GET', path);
  });

  test('calculateFlightDuration puts all eight values in the path', async () => {
    const { service, response, makeRequest } = mockService({ flight_length: { hours: 7, minutes: 15 } });

    const result = await service.calculateFlightDuration('iata', 'JFK', '2026-06-01', '21:30', 'icao', 'EGLL', '2026-06-02', '09:45');

    expect(makeRequest).toHaveBeenCalledWith('GET', '/airports/flight_duration/iata/JFK/2026-06-01/21:30/icao/EGLL/2026-06-02/09:45');
    expect(result).toBe(response);
  });

  test('sends the package version in the User-Agent', () => {
    const service = new SharpApiAirportsService('test-api-key');

    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-airports/${version}`);
  });
});
