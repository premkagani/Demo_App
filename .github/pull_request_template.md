## Summary

Describe the changes made in this branch and why they are needed.

## Details

- Scaffolded Angular frontend with a standalone `AppComponent`
- Added `HttpClient` support and weather fetch UI
- Added CORS policy and `/health` endpoint to backend
- Added Angular proxy config for `/api` requests to `http://localhost:5000`
- Added minimal end-to-end PowerShell script at `scripts/e2e.ps1`
- Added documentation and run instructions to `README.md`

## Testing

- `dotnet restore && dotnet build` in `backend`
- `npm install --legacy-peer-deps` in `frontend`
- `npx ng serve --proxy-config proxy.conf.json` in `frontend`
- Verified frontend is served and backend responds to `/api/weather`

## Notes

- The Angular CLI workspace was configured manually in `frontend/angular.json`
- `frontend/package.json` was updated to include `@angular-devkit/build-angular`
- `frontend/tsconfig.*.json` and `frontend/src/polyfills.ts` were added for Angular build support
