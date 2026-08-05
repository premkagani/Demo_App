# Demo_App

Minimal full-stack demo: .NET 8 Web API backend + Angular v18 frontend.

Run backend:

```powershell
cd backend
dotnet restore
dotnet run
```

Run frontend (requires Node.js and Angular CLI):

```powershell
cd frontend
npm install
npx ng serve --open
```

To run the frontend with the API proxy (for convenient /api forwarding to the backend):

```powershell
cd frontend
npx ng serve --proxy-config proxy.conf.json
```

To run a minimal end-to-end check (backend must be running on :5000 and frontend dev server on :4200):

```powershell
cd ..
powershell -File scripts\e2e.ps1
```

Build for production:

```powershell
cd frontend
npm run build

cd ../backend
dotnet publish -c Release -o ../publish/backend
```
