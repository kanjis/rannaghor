# Fix Sanity CORS Error

When you see **CorsOriginError** in the Studio, add your localhost to Sanity's allowed origins.

## Steps (2 minutes)

1. **Open your project settings:**
   - Go to: https://www.sanity.io/manage/project/ugz4ndpt
   - Or: sanity.io/manage → click your project → **Settings**

2. **Go to API settings:**
   - In the left sidebar, click **API**

3. **Add CORS origin:**
   - Scroll to **CORS Origins**
   - Click **Add CORS origin**
   - Enter: `http://localhost:3000` (no trailing slash)
   - **Check** "Allow credentials"
   - Click **Save**

4. **Refresh the Studio tab** in your browser (Cmd+R or F5)

The Studio should load without the CORS error.
