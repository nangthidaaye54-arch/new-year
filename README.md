# New Year 2027 Greeting Website

## Run in VS Code
1. Extract this folder.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension and choose **Open with Live Server**.

## Customize the Myanmar greeting
Open `script.js` and edit the text inside `GREETING_MESSAGE` near the top. Keep the backticks around the message.

## Music
The Music button currently plays gentle synthesized tones using the browser's Web Audio API. If you want an actual song, place a permitted audio file (for example `music.mp3`) in this folder and replace the audio section in `script.js` with an `Audio` element. Only use music you have permission to share.

## Publish for free
### GitHub Pages
1. Create a GitHub repository and upload the three website files.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.
5. After deployment, GitHub shows the public website URL.

### Netlify
1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the extracted project folder into the deploy area.
4. Copy the generated public URL and share it.

The website is static and does not need a backend.
