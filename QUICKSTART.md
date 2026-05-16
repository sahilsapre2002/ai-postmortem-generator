# Quick Start Guide - AI Incident Postmortem Generator

## 🚀 Get Started in 5 Steps

This guide will get you up and running with the AI Incident Postmortem Generator in under 30 minutes.

---

## Step 1: Get ServiceNow Instance (5 minutes)

### Option A: Personal Developer Instance (Free)
1. Go to https://developer.servicenow.com/
2. Sign up or log in
3. Click **Manage > Instance**
4. Click **Request Instance**
5. Wait 2-5 minutes for provisioning
6. Save your instance URL: `https://[your-instance].service-now.com`

### Option B: Use Existing Instance
If you have access to a company ServiceNow instance, you can use that instead.

---

## Step 2: Set Up GitHub Repository (5 minutes)

### Create Repository
1. Go to https://github.com/
2. Click **New Repository**
3. Name it: `ai-postmortem-generator`
4. Make it **Public** or **Private**
5. Click **Create Repository**

### Clone This Project
```bash
# Navigate to your desired directory
cd "C:\Users\SahilSapre\Desktop"

# If you haven't already, this folder contains the project
cd "AI Postmortem Generator"

# Add remote origin
git remote add origin https://github.com/[YOUR-USERNAME]/ai-postmortem-generator.git

# Stage all files
git add .

# Commit
git commit -m "Initial commit: AI Postmortem Generator project setup"

# Push to GitHub
git push -u origin main
```

---

## Step 3: Configure ServiceNow (10 minutes)

### 3.1 Activate Plugins
1. Log into your ServiceNow instance
2. Navigate to: **System Definition > Plugins**
3. Search and activate:
   - **Now Assist for ITSM** (com.snc.now_assist.itsm)
   - **Knowledge Management** (com.snc.knowledge) - if not active
4. Wait 5-10 minutes for activation

### 3.2 Create Knowledge Base
1. Navigate to: **Knowledge > Administration > Knowledge Bases**
2. Click **New**
3. Fill in:
   - **Title:** Incident Postmortems
   - **Description:** AI-generated postmortem documents
4. Click **Submit**

### 3.3 Create Application in Studio
1. Navigate to: **System Applications > Studio**
2. Click **Create Application**
3. Fill in:
   - **Name:** AI Postmortem Generator
   - **Scope:** (auto-generated as x_[company]_postmortem)
4. Click **Create**

---

## Step 4: Connect ServiceNow to GitHub (5 minutes)

### 4.1 Generate GitHub Token
1. Go to GitHub: **Settings > Developer Settings > Personal Access Tokens**
2. Click **Generate new token (classic)**
3. Select scope: **repo** (full control)
4. Click **Generate token**
5. **Copy the token** (you won't see it again!)

### 4.2 Link in ServiceNow Studio
1. In ServiceNow Studio, click **Source Control** menu
2. Select **Link to Source Control**
3. Enter:
   - **URL:** `https://github.com/[YOUR-USERNAME]/ai-postmortem-generator.git`
   - **Branch:** main
   - **Username:** Your GitHub username
   - **Password:** Your Personal Access Token
4. Click **Link**

---

## Step 5: Build Core Components (5 minutes)

### 5.1 Create Script Includes

Copy the sample scripts from the `src/script-includes/` folder:

1. **PostmortemGenerator.js** - Main generation logic
2. **IncidentDataCollector.js** - Data collection
3. **CMDBAnalyzer.js** - CMDB analysis (create this next)

In Studio:
1. Click **Create Application File**
2. Select **Script Include**
3. Paste the code from the sample files
4. Click **Submit**

### 5.2 Create UI Action

1. In Studio, click **Create Application File**
2. Select **UI Action**
3. Configure:
   - **Name:** Generate Postmortem
   - **Table:** incident
   - **Action name:** generate_postmortem
   - **Show insert:** false
   - **Show update:** true
   - **Condition:** `current.priority == 1 && current.state == 6`
4. Add script:
```javascript
function generatePostmortem() {
    var generator = new PostmortemGenerator();
    var result = generator.generatePostmortem(g_form.getUniqueValue());
    
    if (result.success) {
        alert('Postmortem generated successfully!');
        // Open postmortem review page
    } else {
        alert('Error: ' + result.error);
    }
}
```

---

## Quick Test

### Create Test Incident
1. Navigate to: **Incident > Create New**
2. Fill in:
   - **Priority:** 1 - Critical
   - **Short Description:** "Test P1 Incident"
   - **Description:** "Testing postmortem generator"
3. Add some comments
4. Change **State** to **Resolved**
5. Click **Update**

### Generate Postmortem
1. Look for **Generate Postmortem** button
2. Click it
3. Wait for generation
4. Review the output

---

## Next Steps

### For Development
- Read the full [Planning Document](planning.txt)
- Review [Configuration Guide](docs/configuration.md)
- Check [Test Scenarios](tests/test-scenarios.md)

### For Demo
- Review [Demo Script](demo/demo-script.md)
- Prepare demo incident with rich data
- Practice the 2-3 minute demo flow

### For Production
- Complete all components in planning.txt
- Run full test suite
- Configure production settings
- Train users

---

## Troubleshooting

### "Generate Postmortem" button not showing
- Check incident priority is P1
- Check incident state is Resolved
- Verify UI Action condition
- Refresh the page

### Now Assist not working
- Verify plugin is activated
- Check Now Assist configuration
- Ensure proper licensing
- Test with simple prompt first

### GitHub connection fails
- Verify Personal Access Token is correct
- Check repository URL format
- Ensure token has 'repo' scope
- Try regenerating token

### Script errors
- Check ServiceNow logs: **System Logs > System Log > All**
- Verify Script Includes are in correct scope
- Check for syntax errors
- Test individual functions

---

## Resources

### Documentation
- [README.md](README.md) - Project overview
- [planning.txt](planning.txt) - Complete implementation plan
- [docs/installation.md](docs/installation.md) - Detailed installation
- [docs/configuration.md](docs/configuration.md) - Configuration steps

### ServiceNow Resources
- [Developer Portal](https://developer.servicenow.com/)
- [Now Assist Documentation](https://docs.servicenow.com/)
- [Community Forums](https://www.servicenow.com/community/)

### Support
- GitHub Issues: [Report bugs or request features]
- Email: [your-email@example.com]
- Team: [Your team contact info]

---

## Success Checklist

- [ ] ServiceNow instance accessible
- [ ] GitHub repository created
- [ ] Now Assist plugin activated
- [ ] Knowledge Base configured
- [ ] Application created in Studio
- [ ] GitHub linked to ServiceNow
- [ ] Script Includes created
- [ ] UI Action created
- [ ] Test incident created
- [ ] Postmortem generated successfully

**Once all items are checked, you're ready to build the full solution!**

---

## Estimated Timeline

- **Quick Start:** 30 minutes (this guide)
- **Core Development:** 8-10 hours
- **Testing & Refinement:** 2-3 hours
- **Demo Preparation:** 1-2 hours
- **Total:** ~15-20 hours for complete solution

---

**Need help? Check the [planning.txt](planning.txt) file for detailed implementation steps!**

🎉 **Happy Building!**