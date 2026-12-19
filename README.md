# Airport Management Frontend

Run `npm install` and `npm run dev`, then open the displayed URL. The home page links to Flights and Admin. The Admin link opens `/admin`, where you can manage airlines, aircraft, airports, gates and flights. Use Add to create a record, the `...` button to edit it, and Delete to remove it. Gates require an existing airport ID.

Run `npm test` for the frontend tests.

The Flights link opens `/flighttracker`, where an airport and arrivals or departures can be selected. Flight information will be available once the backend provides flight data.

The development server proxies API requests to `http://localhost:8080`. Start the backend separately. Airline editing requires a backend that supports `PUT /airlines/{id}`. For a production deployment, configure the web server to serve the frontend entry point for client-side routes and proxy `/api`, `/aircraft`, `/airlines` and flight API requests to the backend. The admin page does not provide authentication or authorization.
