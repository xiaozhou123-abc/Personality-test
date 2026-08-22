# CloudBase deployment

The historical test is static. The mutual challenge also needs the `mutualRoom` cloud function and the `mutual_rooms` collection.

## 1. Deploy the website

Run `npm run build:cloudbase`. Upload the contents of `cloudbase-xiaozhou1` in the CloudBase **Website deployment** page. The ready-to-upload package is `cloudbase-xiaozhou1-mutual.zip`. Do not upload it in the file manager.

## 2. Create the database collection

In CloudBase Console, open **Database**, create the collection named `mutual_rooms`, and keep direct client access disabled. The web client only calls the cloud function; all room data stays behind that function.

## 3. Deploy the cloud function

In CloudBase Console, open **Cloud functions** and create a Node.js cloud function named `mutualRoom`.

- Upload the directory `cloudfunctions/mutualRoom` as the function source.
- Entry file: `index.js`
- Entry function: `main`
- Install dependencies from its `package.json`.
- In the function's environment variables, add `MUTUAL_ADMIN_PASSWORD` and set it to the administrator password. Do not put this value in frontend code or Git.

## 4. Enable anonymous authentication

In **Authentication**, enable anonymous sign-in for the environment. This lets friends use a shared challenge link without creating an account.

## 5. Verify after release

1. Open `#/mutual`, create a room, and copy its link.
2. Open the link in another browser or incognito window and submit all answers.
3. Open `#/admin`, look up the room with the administrator password, and issue a code.
4. Enter that code on the result page. A second attempt with the same code must fail.

If the web page says the function cannot be found, the website is deployed but `mutualRoom` was not deployed in the same CloudBase environment.
