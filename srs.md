# Software Requirements Specification
## Employee Directory

**Version:** 1.0  
**Project Type:** Static Web Application  
**Technologies:** HTML, CSS, JavaScript, localStorage, GitHub, Azure Static Web Apps

## 1. Purpose

The Employee Directory provides a browser-based system for creating, viewing, updating, searching, filtering, and deleting employee records.

The project demonstrates front-end development, CRUD operations, form validation, responsive design, browser-based data persistence, Git version control, and cloud deployment.

## 2. Scope

The application allows users to:

- Add employee records
- Edit employee information
- Delete individual employees
- Search employee records
- Filter employees by department
- Filter employees by status
- View employee summary counts
- Store employee data in the browser
- Clear all employee records

The application does not require a backend server, database, user account, or authentication system.

## 3. Intended Users

The application is intended for:

- Human resources personnel
- Office administrators
- Department managers
- Application support personnel
- Internal business users

## 4. Functional Requirements

### FR-1: Add Employee

The system shall allow the user to add an employee with the following information:

- First name
- Last name
- Email address
- Job title
- Department
- Employment status

### FR-2: Generate Employee ID

The system shall automatically assign a unique numeric ID to each employee.

### FR-3: Display Employees

The system shall display employee records in a table.

Each row shall include:

- Employee ID
- Employee name
- Email address
- Job title
- Department
- Status
- Available actions

### FR-4: Edit Employee

The system shall allow the user to edit an existing employee record.

The selected employee's information shall be loaded into the form.

### FR-5: Delete Employee

The system shall allow the user to delete an individual employee record.

The system shall request confirmation before deleting the record.

### FR-6: Clear All Employees

The system shall allow the user to delete all employee records.

The system shall request confirmation before clearing all data.

### FR-7: Search Employees

The system shall allow the user to search by:

- First name
- Last name
- Email address
- Job title
- Department

Search results shall update as the user types.

### FR-8: Filter by Department

The system shall allow the user to filter employees by department.

Supported departments shall include:

- Engineering
- Information Technology
- Human Resources
- Finance
- Operations
- Sales
- Marketing

### FR-9: Filter by Status

The system shall allow the user to filter employees by:

- Active
- Inactive

### FR-10: Summary Dashboard

The system shall display:

- Total employees
- Active employees
- Inactive employees
- Number of represented departments

Summary values shall update automatically.

### FR-11: Local Storage

The system shall store employee records using browser `localStorage`.

Records shall remain available after the page is refreshed or the browser is reopened on the same device.

### FR-12: Form Validation

The system shall prevent submission when required fields are empty.

### FR-13: Email Validation

The system shall require a valid email format.

The system shall prevent duplicate employee email addresses.

## 5. Non-Functional Requirements

### NFR-1: Performance

Employee creation, editing, deletion, searching, and filtering should complete in less than one second under normal use.

### NFR-2: Usability

The interface shall use clear labels, readable text, consistent spacing, and recognizable controls.

### NFR-3: Responsive Design

The application shall support desktop, tablet, and mobile screen sizes.

### NFR-4: Browser Compatibility

The application should work in current versions of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Apple Safari

### NFR-5: Reliability

The application shall preserve valid employee data unless the user deletes it or clears browser storage.

### NFR-6: Security

User-provided content shall be safely displayed to reduce the risk of HTML or script injection.

### NFR-7: Maintainability

The application shall separate structure, presentation, and behavior into:

- `index.html`
- `styles.css`
- `script.js`

## 6. User Interface Requirements

The application shall include:

- Page heading
- Summary cards
- Employee form
- Search field
- Department filter
- Status filter
- Employee table
- Edit button
- Delete button
- Clear All button
- Empty-state message

## 7. Data Requirements

Each employee record shall contain:

```text
id
firstName
lastName
email
jobTitle
department
status
createdAt
updatedAt