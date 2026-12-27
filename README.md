# MoveEasy

MoveEasy is a university web development project for planning a moving service in Kosovo. Visitors can explore services, estimate a price, compare vehicles and manage demo bookings.

## Website pages

| Page | File | Features |
| --- | --- | --- |
| Home | `html/index.html` | Introduction, benefits, moving steps, FAQ and service area |
| Our Services | `html/services.html` | Service descriptions, comparison, filters and a Prishtina map |
| Get a Quote | `html/quote.html` | Live estimate, cost breakdown, presets and local draft controls |
| Vehicles | `html/vehicles.html` | Capacity filters, vehicle recommendations and load simulator |
| Book a Move | `html/booking.html` | Booking form, validation, price summary and interactive route map |
| My Bookings | `html/bookings.html` | Filter, view, edit and cancel locally saved bookings |

## Project structure

```text
Projekti_UEB_2026/
├── html/          Six website pages
├── css/           Page styles and shared footer styles
├── js/            Page interactions, maps and calculations
├── assets/        Illustrations and vehicle photographs
├── react-mui/     Standalone React and Material UI quote page
└── README.md
```

Each page links to its own stylesheet and the shared `css/footer.css`. Home uses `css/style.css`. JavaScript files live in `js/`, and images are loaded from `assets/`.

## Run locally

1. Clone or download the repository.
2. Open the repository folder in VS Code.
3. Start Live Server from the repository root.
4. Open `/html/index.html` in your browser.

Alternatively, if Python is installed, run the following command from the repository root.

```bash
python -m http.server 8000
```

Then open [http://localhost:8000/html/index.html](http://localhost:8000/html/index.html). An internet connection is needed for CDN libraries, map tiles and route requests.

## How it works

- **Services:** Visitors can explore moving options and open the quote calculator with a service preselected.
- **Quotes:** The calculator uses the selected service, room count, distance, floors, elevator and packing options to calculate an example price. Visitors can save and restore a draft or continue to vehicle selection or booking.
- **Vehicles:** Recommendations use an estimated 3 m³ per room. Visitors can filter by capacity, simulate a load and save a vehicle selection.
- **Bookings:** The form validates contact details, date, time and addresses. The booking price uses the selected service and vehicle. The map can show a route distance after two points are selected.
- **My Bookings:** Saved bookings can be viewed, edited, filtered by status or cancelled.

The main site runs in the browser without a backend or database. Quotes, selections and bookings are stored in the browser's local storage. Data is specific to the browser and can be lost if site data is cleared. Bookings and prices are demonstrations and are not sent to a real moving company.

## Technologies

- HTML for page structure and forms
- CSS for responsive layouts, colors and animations
- JavaScript and jQuery for interactive features
- Leaflet and OpenStreetMap for maps
- OSRM for route distance on the booking map
- Git and GitHub for version control and collaboration

## Optional React version

The `react-mui/` folder contains a separate recreation of the Get a Quote page using React, Material UI and Vite. See `react-mui/README.md` for setup and commands. It runs independently of the main website.
