# Profile Avatar Dropdown Implementation Plan

## Information Gathered:
- **Current State:** The dashboard (`login.jsx`) already has a profile avatar button showing name and balance
- **Backend:** The `getProfile` API endpoint already returns: `name`, `phone`, `email`, `balance`, and `transaction` (last 5 transactions)
- **What's Missing:** When clicking the avatar, there's no dropdown showing email and last 5 transactions

## Plan:
- [ ] `frontend/src/Pages/login.jsx`
  - Add state for `showProfile` (to toggle dropdown visibility)
  - Add state for `email` (to store email from profile)
  - Add state for `transactions` (to store last 5 transactions)
  - Modify the useEffect to also fetch email and transactions
  - Add a dropdown/modal that shows when clicking the avatar with:
    - User name
    - Email
    - Balance
    - Last 5 transactions

## Dependent Files:
- None - backend already has all the required data

## Followup Steps:
- None - no additional installations needed
