const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');

/**
 * Service for accessing Airports Database & Flight Duration Calculator API using SharpAPI.com
 */
class SharpApiAirportsService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiAirportsService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, '@sharpapi/sharpapi-node-airports/1.0.1');
  }

  /**
   * Get list of airports with optional filters
   *
   * @param {object} [filters={}] - Filter options
   * @param {number} [filters.per_page=25] - Results per page (max 100)
   * @param {boolean} [filters.iata_assigned] - Filter by IATA code assignment
   * @param {boolean} [filters.icao_assigned] - Filter by ICAO code assignment
   * @param {string} [filters.country] - Filter by country
   * @param {string} [filters.name] - Filter by airport name
   * @param {string} [filters.city] - Filter by city
   * @returns {Promise<object>} - List of airports
   */
  async getAirports(filters = {}) {
    const response = await this.makeRequest('GET', '/airports', filters);
    return response.data;
  }

  /**
   * Get airport information by IATA code
   *
   * @param {string} iataCode - The IATA code of the airport
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByIata(iataCode) {
    const response = await this.makeRequest('GET', `/airports/iata/${iataCode}`);
    return response.data;
  }

  /**
   * Get airport information by ICAO code
   *
   * @param {string} icaoCode - The ICAO code of the airport
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByIcao(icaoCode) {
    const response = await this.makeRequest('GET', `/airports/icao/${icaoCode}`);
    return response.data;
  }

  /**
   * Get airport information by UUID
   *
   * @param {string} uuid - The UUID of the airport
   * @returns {Promise<object>} - Airport information
   */
  async getAirportByUuid(uuid) {
    const response = await this.makeRequest('GET', `/airports/${uuid}`);
    return response.data;
  }

  /**
   * Get airports near a specific location
   *
   * @param {number} latitude - Latitude of the location
   * @param {number} longitude - Longitude of the location
   * @param {number} [radius=100] - Radius in kilometers
   * @param {number} [limit=10] - Maximum number of results to return
   * @returns {Promise<object>} - Nearby airports
   */
  async getNearbyAirports(latitude, longitude, radius = 100, limit = 10) {
    const data = { latitude, longitude, radius, limit };
    const response = await this.makeRequest('GET', '/utility/airports/nearby', data);
    return response.data;
  }

  /**
   * Calculate flight duration between two airports
   *
   * @param {string} fromIata - IATA code of departure airport
   * @param {string} toIata - IATA code of arrival airport
   * @returns {Promise<object>} - Flight duration information
   */
  async calculateFlightDuration(fromIata, toIata) {
    const response = await this.makeRequest('GET', `/utility/flight-duration/${fromIata}/${toIata}`);
    return response.data;
  }

  /**
   * Get all countries with airports
   *
   * @returns {Promise<object>} - List of countries
   */
  async getCountries() {
    const response = await this.makeRequest('GET', '/utility/airports/countries');
    return response.data;
  }

  /**
   * Get all cities with airports in a specific country
   *
   * @param {string} countryCode - ISO country code
   * @returns {Promise<object>} - List of cities
   */
  async getCitiesByCountry(countryCode) {
    const response = await this.makeRequest('GET', `/utility/airports/cities/${countryCode}`);
    return response.data;
  }
}

module.exports = { SharpApiAirportsService };