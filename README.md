# Airport Management Frontend

Run `npm install` and `npm run dev`, then open the displayed URL. The home page links to Flights and Admin. The Admin link opens `/admin`, where you can switch between airlines, aircraft, airports and gates to view and delete records. Use the Add button to open a form for a new record. Gate creation requires an existing airport ID.

The Flights link opens `/flights`, where an airport and arrivals or departures can be selected. Flight information will be available once the backend provides flight data.

The development server proxies API requests to `http://localhost:8080`. Start the backend separately; it is currently unfinished and may need fixes before it can run. For a production deployment, configure the web server to serve the frontend entry point for client-side routes and proxy `/api`, `/aircraft` and `/airlines` to the backend. The admin page does not provide authentication or authorization.
