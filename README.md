# React 19 Modern Forms Demo

This project is a small demo application built to explore modern form handling patterns in React 19.

It uses a simple property bidding workflow to demonstrate how React 19 simplifies async form submissions and UI state management using built-in APIs.

## Features

- Form submission with the `action` prop
- Reading user input with `FormData`
- Result handling with `useActionState`
- Nested pending UI with `useFormStatus`
- Optimistic list updates with `useOptimistic`
- Rollback behavior when a simulated submission fails
- Native HTML form validation

## Demo Scenario

The app shows a fictional property listing and allows a user to place a bid.

When the form is submitted:

- the bid is added to the list immediately using optimistic UI
- the submit button shows a pending state
- the action returns either success or failure after a short simulated delay
- failed submissions roll back automatically

## Simulated Failure Rule

To demonstrate rollback behavior, the app intentionally rejects any bid where the email contains the word `fail`.

Example:

- `fail@temp.com` → simulated server rejection 


