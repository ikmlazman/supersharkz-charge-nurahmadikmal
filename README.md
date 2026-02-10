# Supersharkz Charge Management System
**By Nur Ahmad Ikmal Bin Azman**
azmanikmal@gmail.com

## How to Run the Project

1. Ensure Node.js is installed (https://nodejs.org)
2. Open Command Prompt and navigate to this project folder
3. Run:

   npm install
   npm start

4. Open http://localhost:3000 in your browser

## Assumptions & Trade-offs

Assumptions:
- Admins understand basic financial terms (charge vs. paid amount)
- All charges are in Malaysian Ringgit (RM)
- Student IDs follow a consistent format (e.g., stu_101)
- Users have basic computer literacy for data entry tasks

Trade-offs:
- Used in-memory state instead of localStorage for simplicity (data resets on page refresh) to focus on UI/UX functionality
- Chose modal-based delete confirmation for higher safety over inline confirmation
- Prioritized clarity over visual polish to ensure non-technical admins can use it confidently
- Implemented row-click expansion for details instead of complex navigation to maintain single-page focus

What I Would Improve Next:
- Persist data to localStorage so charges survive page reloads
- Add search/filter functionality for large charge lists
- Implement proper date picker UI for better mobile experience
- Add bulk operations (select multiple charges for actions)
- Create export functionality for reports

## UX Reflection: Preventing Admin Mistakes

1. Mistake: Entering paid amount greater than charge amount (e.g., paying RM200 for a RM150 charge)  
   Prevention: Real-time validation blocks submission and shows clear error message: "Paid amount cannot exceed charge amount". Input field for paid amount has maximum value constraint matching the charge amount.

2. Mistake: Accidentally deleting an important charge record  
   Prevention: Delete requires two distinct steps - first clicking "Delete" button, then confirming in a modal that displays all charge details and includes a prominent warning: "This action cannot be undone".

3. Mistake: Forgetting to enter required Student ID field (which could cause data inconsistencies)  
   Prevention: Form validation highlights missing required fields with specific error messages before allowing submission, and the Student ID field has a clear asterisk indicator for required status.

## Deletion Handling

I designed deletion with multiple safety layers to prevent accidental removal:

1. Visual Separation: Delete button is styled differently from other action buttons (red outline vs. blue outline) to visually distinguish the destructive action
2. Modal Confirmation: Clicking delete opens a modal dialog showing the full charge details (ID, student, amount) with a prominent warning message
3. Two-Step Process: Requires explicit confirmation click after viewing details, with the destructive action button clearly labeled and positioned separately from cancel option
4. Safety Overlay: Modal prevents interaction with other UI elements during confirmation, preventing misclicks
