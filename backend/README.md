# Flipkart Clone Backend

## Setup

1. Extract zip
2. Run:

npm install

3. Create .env file using .env.example

4. Run backend:

npm run dev

Backend URL:
http://localhost:5000

## Important Frontend Changes

Remove all Firebase Firestore logic:

- addDoc
- getDocs
- updateDoc
- deleteDoc
- setDoc
- collection
- query
- where

Replace them with axios/fetch API calls.

Keep Firebase Authentication only.
