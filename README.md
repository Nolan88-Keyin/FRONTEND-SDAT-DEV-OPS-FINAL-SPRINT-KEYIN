# Airport Management Frontend

A React application for viewing airport arrivals and departures and managing aviation records.

[Backend repository](https://github.com/Nolan88-Keyin/BACKEND-SDAT-DEV-OPS-FINAL-SPRINT-KEYIN)

## Demo video

[Watch the frontend demo](https://drive.google.com/file/d/1eduyYnazVk409tLt1cPdEwmOl177l7X_/view?usp=sharing)

## Getting started

Start the backend separately on `http://localhost:8080`. Then, from the frontend repository, run:

```bash
npm install
npm run dev
```

Open the address printed by Vite. The development server forwards API requests to the backend.

## Running with Docker

Start Docker Desktop and run the backend separately on port `8080`. Then build and run the frontend:

```bash
docker build -t airport-frontend .
docker run --rm -p 8088:80 airport-frontend
```

Open [localhost:8088](http://localhost:8088). The container forwards API requests to `host.docker.internal:8080`; it does not start the backend or database. On Linux, add `--add-host host.docker.internal:host-gateway` to the `docker run` command.

To use a different backend, update the proxy addresses in `nginx.conf` and rebuild the image. Stop the frontend with `Ctrl+C`.

## Using the application

- **Flights:** Open `/flighttracker`, select an airport, and switch between arrivals and departures. Use **Refresh flights** to load the latest data.
- **Admin:** Open `/admin` to add, edit, and delete airlines, aircraft, airports, gates, and flights. Use the `...` button to edit a record. Gates require an existing airport ID.

Airline editing requires a backend that supports `PUT /airlines/{id}`. The admin page does not currently provide authentication or authorization.

## Testing

Run the frontend tests with:

```bash
npm test
```

The GitHub Actions workflow also runs the tests and builds the frontend.

See [Manual User Story Testing](USER_STORIES.md) for frontend test scenarios and results.

## Deployment

Build the frontend with `npm run build` or use the Docker image above. When deploying without the image, configure the web server to serve the frontend entry point for client-side routes and forward `/api`, `/aircraft`, `/airlines`, and `/flights` requests to the backend.
