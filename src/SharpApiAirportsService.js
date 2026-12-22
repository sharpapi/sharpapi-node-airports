const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for accessing Airports Database & Flight Duration Calculator API using SharpAPI.com
 *
 * Provides access to nearly 30,000 airports worldwide with detailed information including
 * ICAO, IATA, LID codes, geographical data, and flight duration calculations.
 */
class SharpApiAirportsService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiAirportsService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Get list of airports with optional filters (synchronous endpoint)
   *
   * @param {object} [filters={}] - Filter options
   * @param {number} [filters.page=1] - Page number for pagination
   * @param {number} [filters.per_page=25] - Results per page (max 100)
   * @param {boolean} [filters.iata_assigned] - Filter by IATA code assignment
   * @param {boolean} [filters.icao_assigned] - Filter by ICAO code assignment
   * @param {boolean} [filters.lid_assigned] - Filter by LID code assignment
   * @param {string} [filters.country] - Filter by 2-letter country code
   * @param {string} [filters.timezone] - Filter by full timezone name
   * @param {string} [filters.name] - Filter by airport name (partial match allowed)
   * @param {string} [filters.city] - Filter by city name (partial match allowed)
   * @returns {Promise<object>} - Paginated list of airports with data, links, and meta
   */
  async getAirports(filters = {}) {
    const response = await this.makeRequest('GET', '/airports', filters);
    return response;
  }

  /**
   * Get airport information by UUID (synchronous endpoint)
   *
   * @param {string} uuid - The UUID of the airport
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByUuid(uuid) {
    const response = await this.makeRequest('GET', `/airports/${uuid}`);
    return response;
  }

  /**
   * Get airport information by IATA code (synchronous endpoint)
   *
   * @param {string} iataCode - The IATA code of the airport (e.g., 'LAX', 'JFK')
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByIata(iataCode) {
    const response = await this.makeRequest('GET', `/airports/iata/${iataCode}`);
    return response;
  }

  /**
   * Get airport information by ICAO code (synchronous endpoint)
   *
   * @param {string} icaoCode - The ICAO code of the airport (e.g., 'KLAX', 'KJFK')
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByIcao(icaoCode) {
    const response = await this.makeRequest('GET', `/airports/icao/${icaoCode}`);
    return response;
  }

  /**
   * Get airport information by LID code (synchronous endpoint)
   *
   * @param {string} lidCode - The LID code of the airport
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByLid(lidCode) {
    const response = await this.makeRequest('GET', `/airports/lid/${lidCode}`);
    return response;
  }

  /**
   * Calculate flight duration between two airports (synchronous endpoint)
   *
   * @param {string} departureCodeType - Type of departure code: 'iata', 'icao', or 'lid'
   * @param {string} departureCode - Departure airport code
   * @param {string} departureDate - Departure date in YYYY-MM-DD format
   * @param {string} departureTime - Departure time in HH:MM format
   * @param {string} arrivalCodeType - Type of arrival code: 'iata', 'icao', or 'lid'
   * @param {string} arrivalCode - Arrival airport code
   * @param {string} arrivalDate - Arrival date in YYYY-MM-DD format
   * @param {string} arrivalTime - Arrival time in HH:MM format
   * @returns {Promise<object>} - Flight duration information with detailed breakdown
   *
   * @example
   * // Calculate flight from LAX to JFK
   * const duration = await service.calculateFlightDuration(
   *   'iata', 'LAX', '2026-02-15', '08:00',
   *   'iata', 'JFK', '2026-02-15', '16:30'
   * );
   */
  async calculateFlightDuration(
    departureCodeType,
    departureCode,
    departureDate,
    departureTime,
    arrivalCodeType,
    arrivalCode,
    arrivalDate,
    arrivalTime
  ) {
    const endpoint = `/airports/flight_duration/${departureCodeType}/${departureCode}/${departureDate}/${departureTime}/${arrivalCodeType}/${arrivalCode}/${arrivalDate}/${arrivalTime}`;
    const response = await this.makeRequest('GET', endpoint);
    return response;
  }
}

module.exports = { SharpApiAirportsService };
