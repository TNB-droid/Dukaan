# Dukaan

## Current State

A full-stack shop owner app for Indian shopkeepers with:
- Dashboard with 5 metric cards (total products, stock value, low stock, shortlisted, shopkeepers)
- Product list, add/edit product form with category chips and auto-suggest units
- Product detail page with pricing, amenities, trending/shortlist toggles
- Stock management page with inline editing
- Trending products page
- Shortlist page
- Shopkeeper network with register form and city search
- Shopkeeper detail page
- Bottom navigation with 6 items
- Backend: Motoko with Product, Shopkeeper, DashboardMetrics types

## Requested Changes (Diff)

### Add
- Trending count to DashboardMetrics (backend + frontend)
- Trending Items card on Dashboard now shows real count from backend
- Visual interest: gradient hero section, animated metric cards, section badges

### Modify
- Backend: add `trendingProducts: Nat` field to DashboardMetrics type and getDashboardMetrics function
- Frontend Dashboard: use `metrics.trendingProducts` instead of hardcoded "—"
- ShopkeeperRegistration: relax phone validation to accept international formats (any 7-15 digit number, optional + prefix)
- Shortlist.tsx: remove duplicate `useNavigate` import (lines 1 and 4 both import it under different aliases)
- Overall UI design refresh: richer colors, better typography hierarchy, more engaging cards, animated states, improved empty states, better spacing and visual rhythm across all pages

### Remove
- Hardcoded "—" value on Dashboard Trending Items card
- Duplicate `useNavigate as useNav` import in Shortlist.tsx

## Implementation Plan

1. Update backend `main.mo`: add `trendingProducts` field to `DashboardMetrics` type and compute it in `getDashboardMetrics`
2. Update `backend.d.ts` to include `trendingProducts: bigint` in DashboardMetrics interface
3. Fix `Dashboard.tsx`: replace `"—"` with `Number(metrics.trendingProducts)`
4. Fix `ShopkeeperRegistration.tsx`: update phone regex to allow international numbers (7-15 digits, optional +)
5. Fix `Shortlist.tsx`: remove duplicate import, consolidate to single `useNavigate`
6. UI refresh across all pages: enhanced cards, better gradients, improved typography, richer interactions, polished empty states, more engaging layouts
