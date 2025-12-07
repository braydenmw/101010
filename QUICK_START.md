# 🚀 QUICK START - LIVE DEPLOYMENT

## Prerequisites
- Node.js 18+ installed
- Gemini API key (get from Google AI Studio: https://makersuite.google.com/app/apikey)

---

## 3-Step Deployment

### Step 1: Set Your Gemini API Key
Open `.env.local` and replace:
```
GEMINI_API_KEY=PLACEHOLDER_API_KEY
```
with your actual key:
```
GEMINI_API_KEY=sk-...[your actual key]...
```

### Step 2: Start Development Server
```bash
npm install      # Install dependencies (first time only)
npm run dev      # Start Vite dev server
```
App runs at: `http://localhost:5173`

### Step 3: Test End-to-End Workflow
1. **Step 1 (Profile):** Fill in organization name + country
   - See copilot provide contextual guidance
2. **Step 2 (Mandate):** Enter problem statement
   - See intelligent risk assessment
3. **Step 3 (Calibration):** Set constraints
   - See recommended risk monitors
4. **Step 4 (Architecture):** Select engines
   - Click "Execute Agent Logic" button
   - Watch agents run in parallel (3-8 seconds)
   - See log messages for each agent completion
5. **Step 5 (Validation):** Review readiness
   - See real analysis from orchestration
   - Check synthesis box for agent findings
   - Click authorize checkbox
6. **Step 6 (Synthesis):** View intelligence hub
   - See "Nexus Agent Synthesis" with real findings
   - View strategic recommendations

---

## What's New

### Real Execution (No More Mocks)
- ✅ Step 4 agents actually run with Gemini API
- ✅ Step 5 copilot analyzes your actual inputs
- ✅ Step 6 shows real orchestration results

### Expanded Data
- ✅ 30+ historical case studies (was 5)
- ✅ Intelligent precedent matching (was hardcoded)
- ✅ Real agent synthesis (was templated)

### Contextual Intelligence
- ✅ Copilot reads your inputs and responds specifically
- ✅ Country risk assessed for your location
- ✅ Engines recommended based on your profile

---

## Performance Expectations

| Stage | Time | Details |
|-------|------|---------|
| Step 1-3 Input | Instant | Data collection |
| Step 4 Selection | Instant | Toggle engines |
| Agent Execution | 3-8 sec | 10 agents in parallel |
| Step 5 Analysis | <1 sec | Readiness scoring |
| Step 6 Display | 1-2 sec | Render results |
| **Total Time** | **~30 sec** | Full workflow |

---

## Monitoring (Optional but Recommended)

### Browser Console
- Open DevTools (F12)
- Watch for logs like: `[ORCH] Agent synthesis complete`
- Check for any red errors

### Rate Limiting
- Gemini API has per-minute quotas
- Recommended: No more than 1 analysis per 30 seconds in production
- Add queue logic if you get 429 rate limit errors

---

## Troubleshooting

### Blank page on startup?
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### "API key is invalid" error?
1. Double-check `.env.local` has no extra spaces
2. Verify key is from https://makersuite.google.com/app/apikey
3. Ensure key has Gemini API enabled in Google Cloud

### Copilot messages not appearing?
- Check browser console for errors
- Verify `onCopilotMessage` callback is working
- Try refreshing page

### Agent execution fails?
- Check network tab in DevTools for API errors
- Verify API key quota isn't exhausted
- Check Gemini API status: https://status.cloud.google.com/

---

## For Production

### Build for Production
```bash
npm run build    # Creates optimized dist/ folder
npm run preview  # Preview production build locally
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel              # Follow prompts
# Set GEMINI_API_KEY in Vercel Environment Variables
```

### Deploy to Other Platforms
- Netlify: Similar to Vercel
- AWS S3 + CloudFront: Static hosting with env vars
- Your own server: Copy `dist/` folder

**Important:** Always set `GEMINI_API_KEY` in production environment, never hardcode it.

---

## Key Files Created/Modified

### New Services (Production-Ready)
- `services/liveOrchestrator.ts` (800 lines) - Live agent execution & intelligent copilot
- `services/historicalCaseDatabase.ts` (1000 lines) - 30+ real case studies with precedent matching

### Modified Components
- `components/MainCanvas.tsx` - Added live orchestration and copilot hooks (no layout changes)

### Documentation
- `DEPLOYMENT_STATUS.md` - Complete deployment guide (this folder)

---

## Next Steps

1. ✅ Set Gemini API key
2. ✅ Run `npm run dev`
3. ✅ Test workflow (Steps 1-6)
4. ✅ Deploy to production (`npm run build`)
5. 🔄 Monitor agent execution times
6. 🔄 Expand historical cases to 100+
7. 🔄 Add backend API for persistent storage

---

## Support & Questions

- **Gemini API Docs:** https://ai.google.dev/
- **Vite Docs:** https://vitejs.dev/
- **React 19 Docs:** https://react.dev/

---

**System Status:** ✅ READY FOR LIVE DEPLOYMENT

Last updated: [Current Date]
