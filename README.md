## 🧠 Implementation Details & Decisions

### App Component Structure
Initially, `App.jsx` was located inside the `components` folder. Since `App` serves as the root container of the application, I moved it to the `/src` directory to align with standard React project architecture. This improves clarity and makes the project easier to understand and scale.

### Component Refactoring (Header)
Some components were written using implicit return arrow functions. While valid, I refactored them to use block bodies with explicit `return` statements.

**Reason:**
- Improves readability for UI-heavy components
- Allows easier future extension (logic, hooks, conditions)
- Matches common production-level coding standards


### Dynamic Restaurant Data
The restaurant list was previously rendered using static data. I replaced this with real API-based data fetching using the provided endpoint, ensuring the UI reflects real backend responses.


### State Management (branchName)
I lifted the `branchName` state to the appropriate parent component and passed it down as props to child components such as `Header`. This follows React’s unidirectional data flow and avoids unnecessary duplication of state.


### Overall Approach
My goal was to keep the original functionality intact while improving structure, maintainability, and alignment with real-world frontend practices.
