# AnswerScore.io - Manual Testing Guide

## Prerequisites

✅ Backend running on `http://localhost:8000`  
✅ Frontend running on `http://localhost:3000`

---

## 1. Homepage Test

**URL:** `http://localhost:3000`

**Expected:**
- Homepage loads with hero section
- "Run Your Free AI Visibility Audit" section visible
- Tools showcase section displays
- Footer with links

**Test:**
1. Open browser to `http://localhost:3000`
2. Verify page loads without errors
3. Check browser console for errors (F12)
4. Verify all images and styles load correctly

---

## 2. LLM Traffic Estimator Test

**URL:** `http://localhost:3000/tools/traffic-estimator`

### Test Case 1: Basic Calculation

**Steps:**
1. Navigate to traffic estimator page
2. Fill in form:
   - Brand Name: `TestBrand`
   - Industry: `SaaS`
   - Monthly Traffic: `50000`
   - Revenue Per Visit: `2.50`
3. Click "Calculate Revenue Impact"
4. Wait for results (should take 1-2 seconds)

**Expected Results:**
- Traffic Loss card shows: ~16,875 visits/month (33.8% leakage)
- Monthly Risk card shows: ~$42,187.50
- Opportunity Score: ~66/100
- Annual Revenue Impact: ~$506,250
- Industry Benchmark comparison displayed
- 5+ recommendations listed

**API Test (PowerShell):**
```powershell
$body = @{
    brand_name = "TestBrand"
    monthly_traffic = 50000
    avg_revenue_per_visit = 2.50
    industry = "saas"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v1/traffic-estimate" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

### Test Case 2: Different Industries

Test with different industries to verify varying leakage rates:
- **E-commerce:** 35% base leakage
- **B2B:** 50% base leakage
- **Healthcare:** 30% base leakage
- **Technology:** 52% base leakage

---

## 3. Hard-Fact Linguistic Rewriter Test

**URL:** `http://localhost:3000/tools/rewriter`

### Test Case 1: Marketing Fluff Transformation

**Steps:**
1. Navigate to rewriter page
2. Enter text:
   ```
   Our innovative platform helps businesses grow and succeed in the digital age
   ```
3. Select tone: `Technical & Specific`
4. Click "Transform to Hard Facts"
5. Wait for results

**Expected Results:**
- Fact Density Before: ~0.0
- Fact Density After: ~25.0+
- Citation Score: 250+
- Rewritten text contains specific metrics
- Suggestions panel shows transformations:
  - "innovative" → "patent-pending"
  - "helps businesses" → "increased business revenue by 34%"
- Each suggestion shows confidence score
- Copy button works

**API Test (PowerShell):**
```powershell
$body = @{
    original_text = "Our innovative platform helps businesses grow"
    target_tone = "technical"
    preserve_length = $false
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v1/rewrite" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

### Test Case 2: Already Specific Content

Test with content that already has high fact density:
```
Our platform increased client revenue by 34% across 500+ B2B companies in 2025
```

Expected: Fact density should remain high, minimal changes

---

## 4. Comparison Engine Test

**URL:** `http://localhost:3000/compare/profound`

### Test Case 1: Profound.ai Comparison

**Steps:**
1. Navigate to comparison page
2. Verify page loads

**Expected:**
- Page title: "AnswerScore vs Profound.ai"
- Feature comparison table displays
- AnswerScore advantages highlighted in green
- Competitor advantages (if any) shown
- Pricing comparison visible
- "The AnswerScore Advantage" section
- "Technical Gap in Profound.ai" section
- CTA button at bottom

### Test Case 2: Otterly AI Comparison

**URL:** `http://localhost:3000/compare/otterly`

**Expected:**
- Similar layout to Profound comparison
- Different feature matrix
- Different shortcomings listed

**API Test (PowerShell):**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/v1/comparison/profound"
Invoke-RestMethod -Uri "http://localhost:8000/api/v1/comparison/otterly"
```

---

## 5. Backend API Health Check

### Test All Endpoints

**Root Endpoint:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8000/"
```

Expected response:
```json
{
  "message": "AnswerScore API v2.0",
  "status": "operational",
  "mock_mode": true,
  "endpoints": [
    "/api/v1/audit",
    "/api/v1/blogs/generate",
    "/api/v1/traffic-estimate",
    "/api/v1/comparison/{slug}",
    "/api/v1/rewrite"
  ]
}
```

**API Documentation:**
Open `http://localhost:8000/docs` in browser to see interactive Swagger UI

---

## 6. Error Handling Tests

### Test Case 1: Invalid Traffic Estimate

```powershell
$body = @{
    brand_name = "Test"
    monthly_traffic = -1000  # Invalid negative value
    avg_revenue_per_visit = 2.50
    industry = "saas"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v1/traffic-estimate" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

Expected: Error response with validation message

### Test Case 2: Invalid Comparison Slug

```powershell
Invoke-RestMethod -Uri "http://localhost:8000/api/v1/comparison/nonexistent"
```

Expected: 404 error with message "Comparison for 'nonexistent' not found"

### Test Case 3: Empty Rewrite Text

```powershell
$body = @{
    original_text = ""
    target_tone = "technical"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v1/rewrite" `
    -Method POST `
    -ContentType "application/json" `
    -Body $body
```

Expected: Validation error for minimum length

---

## 7. Frontend Integration Tests

### Test Case 1: Network Tab Verification

1. Open browser DevTools (F12)
2. Go to Network tab
3. Navigate to traffic estimator
4. Fill form and submit
5. Verify:
   - POST request to `/api/v1/traffic-estimate`
   - Status: 200 OK
   - Response contains all expected fields
   - No CORS errors

### Test Case 2: Console Error Check

1. Open browser console (F12)
2. Navigate through all pages:
   - Homepage
   - Traffic Estimator
   - Linguistic Rewriter
   - Comparison pages
3. Verify: No JavaScript errors in console

---

## 8. Responsive Design Test

Test on different screen sizes:
- **Desktop:** 1920x1080
- **Tablet:** 768x1024
- **Mobile:** 375x667

**Pages to test:**
- Homepage
- Traffic Estimator
- Linguistic Rewriter
- Comparison pages

**Expected:**
- All content readable
- Forms usable
- Buttons accessible
- No horizontal scroll
- Cards stack properly on mobile

---

## 9. Performance Test

### Frontend Load Time

1. Open DevTools → Network tab
2. Hard refresh page (Ctrl+Shift+R)
3. Check metrics:
   - DOMContentLoaded: < 1s
   - Load: < 3s
   - First Contentful Paint: < 1s

### API Response Time

Test API response times:
```powershell
Measure-Command {
    Invoke-RestMethod -Uri "http://localhost:8000/api/v1/traffic-estimate" `
        -Method POST `
        -ContentType "application/json" `
        -Body '{"brand_name":"Test","monthly_traffic":10000,"avg_revenue_per_visit":2.0,"industry":"saas"}'
}
```

Expected: < 500ms in mock mode

---

## 10. SEO Verification

### Robots.txt Test

**URL:** `http://localhost:3000/robots.txt`

**Expected:**
- Allows all major AI crawlers (GPTBot, Claude, Gemini, etc.)
- Blocks CCBot
- Includes sitemap reference
- Crawl-delay: 1 for AI bots

### Sitemap Test

**URL:** `http://localhost:3000/sitemap.xml`

**Expected:**
- Lists all major pages
- Includes tool pages
- Includes comparison pages
- Proper priorities set

### Meta Tags Test

View page source on any page and verify:
- Title tag present and descriptive
- Meta description present
- Open Graph tags present
- Canonical URL set
- JSON-LD schema present

---

## 11. Database Migration Test

**Run migration:**
```powershell
npx prisma migrate dev --name add_new_features
```

**Expected:**
- Migration creates new tables:
  - AuditHistory
  - TrafficEstimate
  - Comparison
  - Analytics
- No errors during migration
- Prisma client regenerates successfully

**Verify migration:**
```powershell
npx prisma studio
```

Open Prisma Studio and verify new tables exist

---

## Test Results Checklist

- [ ] Homepage loads correctly
- [ ] Traffic Estimator calculates correctly
- [ ] Linguistic Rewriter transforms text
- [ ] Comparison pages load and display features
- [ ] All API endpoints respond correctly
- [ ] Error handling works as expected
- [ ] No console errors
- [ ] Responsive design works on all sizes
- [ ] Performance metrics meet targets
- [ ] SEO elements present and correct
- [ ] Database migration successful

---

## Known Issues / Limitations

1. **Mock Mode:** Backend is running in mock mode (MOCK_MODE=true)
   - To use real OpenAI API, set OPENAI_API_KEY in backend/.env
   - Change MOCK_MODE=false

2. **Database:** SQLite database needs migration
   - Run `npx prisma migrate dev` before production use

3. **Ad Monetization:** Not yet implemented
   - AdSlot components are placeholders

4. **Advanced Schema:** Partial implementation
   - Product, FAQ, Breadcrumb schemas need to be added

---

## Next Steps After Testing

1. Fix any issues found during testing
2. Run database migration
3. Implement remaining schema types
4. Add unit tests
5. Add integration tests
6. Prepare for production deployment
