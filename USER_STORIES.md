# Manual User Story Testing

These scenarios were verified manually on December 20, 2026 using browser interactions.

## Testing Environment

- React frontend
- Spring Boot REST API
- MySQL database
- Docker
- Google Chrome

## Airport Administration

### US-01: Add Airports

As an administrator, I want to add airports so flights can use them.

- **Test:** Select **Add Airport**, enter a name, unique three-character code, city, and country, and save. Repeat for a second airport.
- **Expected:** Both airports appear in the table with their IDs, names, codes, cities, and countries.
- **Actual:** Both airports appeared with their IDs and entered details.
- **Result:** PASS.

### US-02: Edit an Airport

As an administrator, I want to update airport details so records remain accurate.

- **Test:** Select `...` on a test airport, change its city, save, and refresh the page.
- **Expected:** The updated city remains visible.
- **Actual:** The updated city remained visible after reloading.
- **Result:** PASS.

### US-03: Delete Airports

As an administrator, I want to remove unused airports.

- **Test:** Delete the test flight and gates first, then select **Delete** for each test airport.
- **Expected:** Each airport disappears from the table and remains absent after refreshing.
- **Actual:** Both airports remained absent after deletion and reload.
- **Result:** PASS.

## Airline Administration

### US-04: Add an Airline

As an administrator, I want to create an airline record.

- **Test:** Select **Add Airline**, enter a test name and code, and save.
- **Expected:** The airline appears in the table with its ID, name, and code.
- **Actual:** The airline appeared with its ID, name, and code.
- **Result:** PASS.

### US-05: Edit an Airline

As an administrator, I want to update an airline's details.

- **Test:** Select `...` on the test airline, change its name, save, and refresh the page.
- **Expected:** The updated name remains visible.
- **Actual:** The updated airline name remained visible after reloading.
- **Result:** PASS.

### US-06: Delete an Airline

As an administrator, I want to remove an unused airline.

- **Test:** After deleting the test flight and aircraft, select **Delete** on the test airline.
- **Expected:** The airline disappears from the table and remains absent after refreshing.
- **Actual:** The airline remained absent after deletion and reload.
- **Result:** PASS.

## Aircraft Administration

### US-07: Add an Aircraft

As an administrator, I want to add an aircraft so it can be selected for a flight.

- **Test:** Select **Add Aircraft**, enter a type, airline name, and non-negative passenger count, then save.
- **Expected:** The aircraft appears in the table with its ID, type, airline name, and passenger count.
- **Actual:** The aircraft appeared with its ID, type, airline name, and passenger count.
- **Result:** PASS.

### US-08: Edit an Aircraft

As an administrator, I want to update an aircraft's details.

- **Test:** Select `...` on the test aircraft, change its passenger count, save, and refresh the page.
- **Expected:** The updated count remains visible.
- **Actual:** The updated passenger count remained visible after reloading.
- **Result:** PASS.

### US-09: Delete an Aircraft

As an administrator, I want to remove an unused aircraft.

- **Test:** After deleting the test flight, select **Delete** on the test aircraft.
- **Expected:** The aircraft disappears from the table and remains absent after refreshing.
- **Actual:** The aircraft remained absent after deletion and reload.
- **Result:** PASS.

## Gate Administration

### US-10: Add Gates

As an administrator, I want to create gates at existing airports.

- **Test:** Select **Add Gate**; enter a gate number, terminal, status, and the first test airport's ID. Save, then repeat for the second airport.
- **Expected:** Both gates appear with their numbers, terminals, statuses, and correct airport IDs and codes.
- **Actual:** Both gates appeared with the correct details, airport IDs, and codes.
- **Result:** PASS.

### US-11: Edit a Gate

As an administrator, I want to update a gate's details.

- **Test:** Select `...` on a test gate, change its number, save, and refresh the page.
- **Expected:** The updated gate number remains visible.
- **Actual:** The updated gate number remained visible after reloading.
- **Result:** PASS.

### US-12: Delete Gates

As an administrator, I want to remove unused gates.

- **Test:** After deleting the test flight, select **Delete** on each test gate.
- **Expected:** Each gate disappears from the table and remains absent after refreshing.
- **Actual:** Both gates remained absent after deletion and reload.
- **Result:** PASS.

## Flight Administration

### US-13: Add a Flight

As an administrator, I want to schedule a flight between airports.

- **Test:** Select **Add Flight**, enter a flight number, departure and later arrival times, and status, select the two test airports, test aircraft, and respective gates, and save.
- **Expected:** The flight appears in the table with the selected route, aircraft, times, and status.
- **Actual:** The flight appeared with its route, aircraft, times, and status.
- **Result:** PASS.

### US-14: Edit a Flight

As an administrator, I want to update a flight's status.

- **Test:** Select `...` on the test flight, change its status to `DELAYED`, save, and refresh the page.
- **Expected:** The updated status remains visible.
- **Actual:** The updated flight status remained visible after reloading.
- **Result:** PASS.

### US-15: Reject Invalid Flight Times

As an administrator, I want invalid flight times rejected so the schedule remains consistent.

- **Test:** Edit the test flight and set its arrival time earlier than or equal to its departure time. Attempt to save.
- **Expected:** The form displays “Arrival time must be after departure time.” The previously saved flight remains unchanged.
- **Actual:** An invalid arrival time was rejected and the saved flight remained unchanged.
- **Result:** PASS.

### US-16: Filter Gates by Airport

As an administrator, I want to select gates belonging to the chosen airports.

- **Test:** Open the flight form, select the first test airport and one of its gates as the departure location, then change the departure airport to the second test airport and inspect the gate options.
- **Expected:** Only gates belonging to the selected airport are offered; changing the airport clears any previous departure gate selection.
- **Actual:** Changing the departure airport cleared the gate and showed only its gates.
- **Result:** PASS.

### US-17: Delete a Flight

As an administrator, I want to remove a flight that is no longer needed.

- **Test:** After completing the tracker scenarios, select **Delete** for the test flight, refresh the table, and check the departure and arrival boards.
- **Expected:** The flight no longer appears in Admin or on either board.
- **Actual:** The deleted flight disappeared from Admin and both boards.
- **Result:** PASS.

## Public Flight Tracker

### US-18: View Arrivals and Departures

As a visitor, I want to view flights for an airport so I can check their status.

- **Test:** Open **Flights**, select the test flight's departure airport and choose **Departures**. Then select its arrival airport and choose **Arrivals**.
- **Expected:** The flight appears in both views with the correct other airport, time, gate, and current status.
- **Actual:** The flight appeared on both boards with its route, time, gate, and status.
- **Result:** PASS.

### US-19: View an Empty Board

As a visitor, I want a clear message when no flights match my selection.

- **Test:** In an isolated test database, select an airport and direction with no matching flights.
- **Expected:** The page displays “No arrivals to display.” or “No departures to display.” as appropriate.
- **Actual:** An empty arrival board displayed the expected message.
- **Result:** PASS.

### US-20: Refresh Flight Information

As a visitor, I want to refresh flight information so I can see an updated status.

- **Test:** Leave the test flight's board open. In another tab, change its status in Admin; return to the board and select **Refresh flights**.
- **Expected:** The board displays the updated status.
- **Actual:** Refreshing the board showed the status changed in another tab.
- **Result:** PASS.

### US-21: View an Empty Airport List

As a visitor, I want to know when there are no airports to select.

- **Test:** Open the tracker using a separate, empty test database.
- **Expected:** The page displays “No airports are available.” and disables the airport selector.
- **Actual:** The empty airport list displayed its message and disabled the selector.
- **Result:** PASS.

### US-22: Retry a Failed Flight Request

As a visitor, I want to retry loading flights after a connection problem.

- **Test:** In an isolated test environment, select an airport, stop the API, and select **Refresh flights**. Restart the API and select **Retry flights**.
- **Expected:** An error is shown while the API is unavailable; after retrying, the flight list or empty-board message appears.
- **Actual:** An error appeared while the API was stopped; retry succeeded after restarting it.
- **Result:** PASS.

## General Navigation and Forms

### US-23: Cancel an Edit

As an administrator, I want to cancel an edit without saving unwanted changes.

- **Test:** Open `...` on a test airport, change its name, and select **Cancel**. Refresh the table.
- **Expected:** The original name remains unchanged.
- **Actual:** Cancelling the edit preserved the original airport name.
- **Result:** PASS.

### US-24: Navigate and Reload

As a visitor, I want to navigate between pages and reload the tracker.

- **Test:** Use the Home, Flights, and Admin links. Open `/flighttracker` directly and refresh the browser.
- **Expected:** Each link opens its page, and the tracker loads after a direct visit and refresh.
- **Actual:** Home, Flights, and Admin navigation and direct tracker reload worked.
- **Result:** PASS.

## Test Summary

| Area | Passed | Failed | Not run |
| --- | ---: | ---: | ---: |
| Airports | 3 | 0 | 0 |
| Airlines | 3 | 0 | 0 |
| Aircraft | 3 | 0 | 0 |
| Gates | 3 | 0 | 0 |
| Flights | 5 | 0 | 0 |
| Public flight tracker | 5 | 0 | 0 |
| Navigation and forms | 2 | 0 | 0 |
| **Total** | **24** | **0** | **0** |

Results reflect the isolated local environment described above.
