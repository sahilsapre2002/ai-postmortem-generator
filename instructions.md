# Step-by-Step Instructions to Complete AI Incident Postmortem Generator

## 📋 Complete Project Implementation Guide

Follow these instructions **sequentially** to build and deploy your AI Incident Postmortem Generator.

---

## Phase 1: Initial Setup (Day 1 - 2 hours)

### Step 1: Set Up ServiceNow Developer Instance

1. **Get Personal Developer Instance (PDI)**
   - Go to: https://developer.servicenow.com/
   - Click **Sign Up** (or log in if you have an account)
   - Navigate to **Manage > Instance**
   - Click **Request Instance**
   - Select: **Vancouver** or latest version
   - Wait 2-5 minutes for provisioning
   - **Save your credentials:**
     - Instance URL: `https://[your-instance].service-now.com`
     - Username: `admin`
     - Password: (provided by developer portal)

2. **Log into Your Instance**
   - Open your instance URL in browser
   - Login with admin credentials
   - Verify you can access the platform

### Step 2: Set Up GitHub Repository

1. **Create GitHub Repository**
   - Go to: https://github.com/
   - Click **New Repository**
   - Repository name: `ai-postmortem-generator`
   - Description: "AI-powered postmortem generator for ServiceNow P1 incidents"
   - Choose: **Public** (or Private if preferred)
   - ✅ Check: "Add a README file"
   - Click **Create Repository**

2. **Generate Personal Access Token**
   - Go to: GitHub Settings > Developer Settings > Personal Access Tokens
   - Click **Generate new token (classic)**
   - Token name: "ServiceNow Integration"
   - Select scopes:
     - ✅ `repo` (full control of private repositories)
   - Click **Generate token**
   - **⚠️ IMPORTANT: Copy and save the token immediately!**

3. **Push Local Code to GitHub**
   ```bash
   # In your project directory
   cd "C:\Users\SahilSapre\Desktop\AI Postmortem Generator"
   
   # Add remote origin
   git remote add origin https://github.com/[YOUR-USERNAME]/ai-postmortem-generator.git
   
   # Rename branch to main
   git branch -M main
   
   # Push to GitHub
   git push -u origin main
   ```

---

## Phase 2: ServiceNow Configuration (Day 1 - 1 hour)

### Step 3: Activate Required Plugins

1. **Navigate to Plugins**
   - In ServiceNow, type in filter navigator: `plugins`
   - Click: **System Definition > Plugins**

2. **Activate Now Assist for ITSM**
   - Search: `now assist`
   - Find: **Now Assist for ITSM** (com.snc.now_assist.itsm)
   - Click **Activate/Upgrade**
   - Review dependencies (will auto-install)
   - Click **Activate**
   - ⏱️ Wait 5-10 minutes for activation
   - Refresh your browser

3. **Verify Other Required Plugins are Active**
   - Search and verify these are **Active**:
     - ✅ Incident Management (com.snc.incident) - usually pre-installed
     - ✅ Knowledge Management (com.snc.knowledge)
     - ✅ Flow Designer (com.glide.flow_designer)
     - ✅ CMDB (com.snc.cmdb)
   - If any are inactive, activate them

### Step 4: Configure Now Assist

1. **Initial Setup**
   - Navigate to: **Now Assist > Administration**
   - Click **Get Started** or **Configure**
   - Accept terms and conditions
   - Select **Incident Management** as enabled module
   - Click **Save**

2. **Configure Settings**
   - Navigate to: **Now Assist > Settings**
   - Set:
     - Confidence Threshold: `0.7`
     - Max Response Length: `2000 tokens`
     - Enable Learning: `Yes`
     - Language: `English`
   - Click **Save**

3. **Test Now Assist**
   - Navigate to any incident
   - Look for Now Assist icon/suggestions
   - If visible, Now Assist is working ✅

### Step 5: Configure Knowledge Management

1. **Create Knowledge Base**
   - Navigate to: **Knowledge > Administration > Knowledge Bases**
   - Click **New**
   - Fill in:
     - Title: `Incident Postmortems`
     - Description: `Automated postmortem documents for P1/P2 incidents`
     - Owner: `System Administrator`
   - Click **Submit**
   - **Save the sys_id** for later use

2. **Create KB Categories**
   - Navigate to: **Knowledge > Administration > Categories**
   - Click **New**
   - Create category:
     - Label: `P1 Incidents`
     - Value: `p1_incidents`
     - Knowledge Base: `Incident Postmortems`
   - Click **Submit**
   - Repeat for `P2 Incidents` if needed

3. **Set KB Permissions**
   - Open your Knowledge Base record
   - Go to **Can Read** tab:
     - Add role: `itil`
     - Add role: `admin`
   - Go to **Can Contribute** tab:
     - Add role: `itil`
   - Click **Update**

---

## Phase 3: Create ServiceNow Application (Day 2 - 1 hour)

### Step 6: Create Scoped Application

1. **Open Studio**
   - Navigate to: **System Applications > Studio**
   - Click **Create Application**

2. **Configure Application**
   - Name: `AI Postmortem Generator`
   - Scope: (auto-generated as `x_[company]_postmortem`)
   - Version: `1.0.0`
   - Description: `Automates postmortem generation for P1 incidents using Now Assist`
   - Click **Create**

3. **Link to GitHub**
   - In Studio, click **Source Control** menu (top right)
   - Select **Link to Source Control**
   - Enter:
     - URL: `https://github.com/[YOUR-USERNAME]/ai-postmortem-generator.git`
     - Branch: `main`
     - Username: Your GitHub username
     - Password: Your Personal Access Token (from Step 2)
   - Click **Link**
   - ✅ Verify connection successful

---

## Phase 4: Build Core Components (Day 2-3 - 6 hours)

### Step 7: Create Script Includes

#### 7.1 Create IncidentDataCollector

1. In Studio, click **Create Application File**
2. Select **Script Include**
3. Fill in:
   - Name: `IncidentDataCollector`
   - API Name: `IncidentDataCollector`
   - Description: `Collects and organizes incident data for postmortem generation`
4. Copy code from: `src/script-includes/IncidentDataCollector.js`
5. Paste into Script field
6. Click **Submit**

#### 7.2 Create CMDBAnalyzer

1. Click **Create Application File**
2. Select **Script Include**
3. Fill in:
   - Name: `CMDBAnalyzer`
   - API Name: `CMDBAnalyzer`
   - Description: `Analyzes CMDB relationships for impact assessment`
4. Add this code:
```javascript
var CMDBAnalyzer = Class.create();
CMDBAnalyzer.prototype = {
    initialize: function() {
        // Constructor
    },
    
    analyzeCIs: function(incidentSysId) {
        var affectedCIs = [];
        
        // Get CIs related to incident
        var taskCI = new GlideRecord('task_ci');
        taskCI.addQuery('task', incidentSysId);
        taskCI.query();
        
        while (taskCI.next()) {
            var ci = taskCI.ci_item.getRefRecord();
            if (ci.isValidRecord()) {
                affectedCIs.push({
                    sys_id: ci.getValue('sys_id'),
                    name: ci.getValue('name'),
                    type: ci.getValue('sys_class_name'),
                    status: ci.getDisplayValue('operational_status')
                });
            }
        }
        
        return {
            affectedCIs: affectedCIs,
            count: affectedCIs.length
        };
    },
    
    type: 'CMDBAnalyzer'
};
```
5. Click **Submit**

#### 7.3 Create PostmortemGenerator

1. Click **Create Application File**
2. Select **Script Include**
3. Fill in:
   - Name: `PostmortemGenerator`
   - API Name: `PostmortemGenerator`
   - Description: `Main script for generating AI-powered postmortem documents`
4. Copy code from: `src/script-includes/PostmortemGenerator.js`
5. Paste into Script field
6. Click **Submit**

### Step 8: Create UI Action (Generate Postmortem Button)

1. In Studio, click **Create Application File**
2. Select **UI Action**
3. Fill in:
   - **Name:** `Generate Postmortem`
   - **Table:** `incident`
   - **Action name:** `generate_postmortem`
   - **Form button:** ✅ Checked
   - **Show insert:** ❌ Unchecked
   - **Show update:** ✅ Checked
   - **Condition:** `current.priority == 1 && current.state == 6`
   - **Order:** `100`

4. **Script:**
```javascript
function generatePostmortem() {
    // Get incident sys_id
    var incidentSysId = g_form.getUniqueValue();
    
    // Show loading message
    g_form.addInfoMessage('Generating postmortem... Please wait.');
    
    // Call server-side script
    var ga = new GlideAjax('PostmortemGenerator');
    ga.addParam('sysparm_name', 'generatePostmortem');
    ga.addParam('sysparm_incident_id', incidentSysId);
    ga.getXMLAnswer(function(response) {
        var result = JSON.parse(response);
        
        if (result.success) {
            g_form.addInfoMessage('Postmortem generated successfully!');
            // Open postmortem review page
            var url = 'postmortem_review.do?sysparm_postmortem_id=' + result.postmortem_id;
            window.open(url, '_blank');
        } else {
            g_form.addErrorMessage('Error generating postmortem: ' + result.error);
        }
    });
}
```
5. Click **Submit**

### Step 9: Create Business Rule (Detect P1 Resolution)

1. Click **Create Application File**
2. Select **Business Rule**
3. Fill in:
   - **Name:** `Detect P1 Resolution`
   - **Table:** `incident`
   - **When:** `after`
   - **Insert:** ❌
   - **Update:** ✅
   - **Filter Conditions:**
     - Priority is 1 - Critical
     - State changes to Resolved

4. **Script:**
```javascript
(function executeRule(current, previous) {
    // Check if this is a P1 incident that just got resolved
    if (current.priority == 1 && current.state == 6 && previous.state != 6) {
        // Log the event
        gs.info('P1 Incident ' + current.number + ' resolved. Postmortem generation available.');
        
        // Optional: Send notification to assigned user
        gs.eventQueue('incident.p1.resolved', current, current.assigned_to, current.assignment_group);
    }
})(current, previous);
```
5. Click **Submit**

---

## Phase 5: Create UI Components (Day 3 - 3 hours)

### Step 10: Create Postmortem Review UI Page

1. Click **Create Application File**
2. Select **UI Page**
3. Fill in:
   - **Name:** `postmortem_review`
   - **Description:** `Review and edit generated postmortem`

4. **HTML:**
```html
<?xml version="1.0" encoding="utf-8" ?>
<j:jelly trim="false" xmlns:j="jelly:core" xmlns:g="glide" xmlns:j2="null" xmlns:g2="null">
    <g:ui_form>
        <h1>Postmortem Review</h1>
        <div id="postmortem_content">
            <h2>Executive Summary</h2>
            <textarea id="executive_summary" rows="4" style="width:100%"></textarea>
            
            <h2>Timeline</h2>
            <textarea id="timeline" rows="8" style="width:100%"></textarea>
            
            <h2>Root Cause Analysis</h2>
            <textarea id="root_cause" rows="6" style="width:100%"></textarea>
            
            <h2>Impact Assessment</h2>
            <textarea id="impact" rows="4" style="width:100%"></textarea>
            
            <h2>Resolution Steps</h2>
            <textarea id="resolution" rows="6" style="width:100%"></textarea>
            
            <h2>Action Items</h2>
            <textarea id="action_items" rows="6" style="width:100%"></textarea>
            
            <h2>Lessons Learned</h2>
            <textarea id="lessons" rows="4" style="width:100%"></textarea>
        </div>
        
        <div style="margin-top: 20px;">
            <button onclick="publishToKB()">Publish to Knowledge Base</button>
            <button onclick="regenerate()">Regenerate</button>
            <button onclick="window.close()">Cancel</button>
        </div>
    </g:ui_form>
</j:jelly>
```

5. **Client Script:**
```javascript
function publishToKB() {
    // Collect all content
    var postmortem = {
        executive_summary: document.getElementById('executive_summary').value,
        timeline: document.getElementById('timeline').value,
        root_cause: document.getElementById('root_cause').value,
        impact: document.getElementById('impact').value,
        resolution: document.getElementById('resolution').value,
        action_items: document.getElementById('action_items').value,
        lessons: document.getElementById('lessons').value
    };
    
    // Call server to publish
    var ga = new GlideAjax('PostmortemGenerator');
    ga.addParam('sysparm_name', 'publishToKB');
    ga.addParam('sysparm_postmortem', JSON.stringify(postmortem));
    ga.getXMLAnswer(function(response) {
        var result = JSON.parse(response);
        if (result.success) {
            alert('Published to Knowledge Base successfully!');
            window.close();
        } else {
            alert('Error: ' + result.error);
        }
    });
}

function regenerate() {
    if (confirm('This will discard your edits. Continue?')) {
        location.reload();
    }
}
```
6. Click **Submit**

---

## Phase 6: Create Flow Designer Workflow (Day 4 - 2 hours)

### Step 11: Create Postmortem Generation Flow

1. Navigate to: **Flow Designer**
2. Click **New > Flow**
3. Fill in:
   - Name: `Generate Postmortem Flow`
   - Description: `Orchestrates postmortem generation process`

4. **Add Trigger:**
   - Type: **Record**
   - Table: `Incident`
   - Condition: Priority is 1 AND State is Resolved
   - Click **Done**

5. **Add Actions:**
   
   **Action 1: Script - Collect Incident Data**
   - Add: **Script** action
   - Name: `Collect Incident Data`
   - Script:
   ```javascript
   var collector = new IncidentDataCollector();
   var incidentData = collector.collectData(trigger.incident.sys_id);
   fd_data.incidentData = incidentData;
   ```
   
   **Action 2: Script - Analyze CMDB**
   - Add: **Script** action
   - Name: `Analyze CMDB`
   - Script:
   ```javascript
   var analyzer = new CMDBAnalyzer();
   var cmdbData = analyzer.analyzeCIs(trigger.incident.sys_id);
   fd_data.cmdbData = cmdbData;
   ```
   
   **Action 3: Script - Generate Postmortem**
   - Add: **Script** action
   - Name: `Generate Postmortem`
   - Script:
   ```javascript
   var generator = new PostmortemGenerator();
   var result = generator.generatePostmortem(trigger.incident.sys_id);
   fd_data.postmortem = result;
   ```

6. **Save and Activate Flow**
   - Click **Save**
   - Click **Activate**
   - Test the flow

---

## Phase 7: Testing (Day 4-5 - 3 hours)

### Step 12: Create Test Data

1. **Create Test P1 Incident**
   - Navigate to: **Incident > Create New**
   - Fill in:
     - **Caller:** System Administrator
     - **Short Description:** `Production Database Outage - Customer Portal Down`
     - **Description:** `Critical production database experiencing connection timeouts. Customer portal is completely unavailable.`
     - **Priority:** `1 - Critical`
     - **Category:** `Database`
     - **Assignment Group:** `Database`

2. **Add Comments and Work Notes**
   - Add multiple comments simulating incident response:
   ```
   10:15 AM - Initial report: Customer portal returning 500 errors
   10:18 AM - Database team investigating connection timeouts
   10:25 AM - Identified: Primary DB server at 98% CPU
   10:30 AM - Root cause: Runaway query from new feature deployment
   10:35 AM - Query killed, CPU normalizing
   10:45 AM - Service restored, monitoring for stability
   11:00 AM - Confirmed stable, incident resolved
   ```

3. **Link CMDB CIs**
   - Go to **Configuration Items** tab
   - Add related CIs:
     - PROD-DB-01 (Database Server)
     - WEB-APP-01 (Application Server)
     - Customer Portal (Business Service)

4. **Resolve the Incident**
   - Change **State** to: `Resolved`
   - Add **Resolution Notes:**
   ```
   Root Cause: Inefficient SQL query in v2.3.1 deployment caused database CPU spike
   Resolution: Killed runaway query, rolled back deployment to v2.3.0
   Impact: Approximately 2000 customers unable to access portal for 45 minutes
   Prevention: Implement query performance testing in CI/CD pipeline
   ```
   - Click **Update**

### Step 13: Test Postmortem Generation

1. **Verify Button Appears**
   - Open the resolved P1 incident
   - Look for **Generate Postmortem** button
   - If not visible, check:
     - Priority is 1 - Critical
     - State is Resolved
     - UI Action condition is correct

2. **Generate Postmortem**
   - Click **Generate Postmortem** button
   - Wait 10-30 seconds for generation
   - Verify postmortem review page opens

3. **Review Generated Content**
   - Check all sections are populated:
     - ✅ Executive Summary
     - ✅ Timeline
     - ✅ Root Cause Analysis
     - ✅ Impact Assessment
     - ✅ Resolution Steps
     - ✅ Action Items
     - ✅ Lessons Learned

4. **Test Editing**
   - Make edits to any section
   - Verify changes are saved

5. **Test Publishing**
   - Click **Publish to Knowledge Base**
   - Verify success message
   - Navigate to Knowledge Base
   - Search for the article
   - Verify article is published and searchable

### Step 14: Run Test Scenarios

Follow all test scenarios in: `tests/test-scenarios.md`

Key tests to run:
- ✅ Basic P1 incident
- ✅ Complex multi-CI incident
- ✅ Incident with extensive history
- ✅ Minimal data incident
- ✅ KB publishing
- ✅ Edit and regenerate
- ✅ Permissions
- ✅ Error handling

---

## Phase 8: Commit to GitHub (Day 5 - 30 minutes)

### Step 15: Commit Changes from ServiceNow

1. **In ServiceNow Studio**
   - Click **Source Control** menu
   - Select **Commit**
   - Review changed files
   - Enter commit message:
   ```
   feat: Complete AI Postmortem Generator implementation
   
   - Added Script Includes (PostmortemGenerator, IncidentDataCollector, CMDBAnalyzer)
   - Created UI Action for Generate Postmortem button
   - Built Business Rule for P1 detection
   - Implemented UI Page for postmortem review
   - Created Flow Designer workflow
   - Tested with sample P1 incident
   ```
   - Click **Commit**

2. **Verify on GitHub**
   - Go to your GitHub repository
   - Verify new commits appear
   - Check all files are present

### Step 16: Create Update Set

1. **Export Update Set**
   - Navigate to: **System Update Sets > Local Update Sets**
   - Find your update set (auto-created by Studio)
   - Click on it
   - Click **Export to XML**
   - Save file as: `AI_Postmortem_Generator_v1.0.xml`

2. **Add to GitHub**
   ```bash
   # In your local project directory
   cd "C:\Users\SahilSapre\Desktop\AI Postmortem Generator"
   
   # Copy the exported XML to update-sets folder
   # Then commit
   git add update-sets/AI_Postmortem_Generator_v1.0.xml
   git commit -m "Add Update Set for v1.0"
   git push origin main
   ```

---

## Phase 9: Demo Preparation (Day 5 - 2 hours)

### Step 17: Prepare Demo Environment

1. **Create Demo Incident**
   - Create a realistic P1 incident with:
     - Rich comments and work notes
     - Multiple CMDB CIs
     - Clear timeline of events
     - Detailed resolution notes
   - Keep it in "In Progress" state initially

2. **Prepare Demo Script**
   - Review: `demo/demo-script.md`
   - Practice the 2-3 minute demo flow
   - Time yourself
   - Prepare for Q&A

3. **Take Screenshots**
   - Before: Incident with lots of data
   - During: Generate button click
   - After: Generated postmortem
   - Published: KB article

4. **Record Backup Video** (Optional)
   - Record successful generation
   - Use as backup if live demo fails

### Step 18: Practice Demo

1. **Run Through Complete Flow**
   - Show incident list
   - Open P1 incident
   - Explain the problem (2-3 hours manual work)
   - Click Generate Postmortem
   - Show generated content
   - Make quick edit
   - Publish to KB
   - Show searchable article

2. **Time Your Demo**
   - Target: 2-3 minutes
   - Practice until smooth

3. **Prepare Q&A Responses**
   - Review common questions in demo script
   - Prepare technical answers
   - Know your metrics (95% impact, 88% feasibility, 96% wow)

---

## Phase 10: Documentation & Final Touches (Day 5 - 1 hour)

### Step 19: Update Documentation

1. **Update README.md**
   - Add screenshots
   - Update installation instructions
   - Add demo video link (if created)
   - Update team member names

2. **Complete Configuration Guide**
   - Verify all steps are accurate
   - Add troubleshooting tips
   - Include screenshots

3. **Create Release Notes**
   - Document version 1.0 features
   - List known limitations
   - Add future enhancements

### Step 20: Final Checklist

**Before Demo/Submission:**

- [ ] ServiceNow instance accessible
- [ ] All plugins activated
- [ ] Knowledge Base configured
- [ ] Application created and working
- [ ] All Script Includes created
- [ ] UI Action visible on P1 incidents
- [ ] Business Rule active
- [ ] UI Page functional
- [ ] Flow Designer workflow active
- [ ] Test incident created with rich data
- [ ] Postmortem generation tested successfully
- [ ] KB publishing tested successfully
- [ ] Code committed to GitHub
- [ ] Update Set exported and in GitHub
- [ ] README.md updated
- [ ] Demo script practiced
- [ ] Screenshots taken
- [ ] Backup video recorded (optional)
- [ ] Q&A preparation complete

---

## Troubleshooting Guide

### Issue: "Generate Postmortem" button not showing

**Solutions:**
1. Check incident priority is 1 - Critical
2. Check incident state is Resolved (6)
3. Verify UI Action condition: `current.priority == 1 && current.state == 6`
4. Clear browser cache and refresh
5. Check UI Action is active

### Issue: Now Assist not generating content

**Solutions:**
1. Verify Now Assist plugin is activated
2. Check Now Assist configuration in Administration
3. Ensure proper licensing (PDI should have it)
4. Test with simple prompt first
5. Check system logs for errors
6. Use fallback template if AI unavailable

### Issue: GitHub connection fails

**Solutions:**
1. Verify Personal Access Token is correct
2. Check token has 'repo' scope
3. Verify repository URL format
4. Try regenerating token
5. Check network connectivity

### Issue: Script errors

**Solutions:**
1. Check ServiceNow logs: **System Logs > System Log > All**
2. Verify Script Includes are in correct scope
3. Check for syntax errors
4. Test individual functions in Scripts - Background
5. Verify all required fields are populated

### Issue: KB publishing fails

**Solutions:**
1. Verify Knowledge Base exists
2. Check user has 'knowledge' role
3. Verify KB permissions
4. Check KB category exists
5. Review error logs

---

## Timeline Summary

| Phase | Duration | Tasks |
|-------|----------|-------|
| Phase 1: Initial Setup | 2 hours | ServiceNow PDI, GitHub setup |
| Phase 2: Configuration | 1 hour | Plugins, Now Assist, KB |
| Phase 3: Application | 1 hour | Create app, link GitHub |
| Phase 4: Core Components | 6 hours | Script Includes, UI Action, Business Rule |
| Phase 5: UI Components | 3 hours | UI Page, styling |
| Phase 6: Flow Designer | 2 hours | Workflow creation |
| Phase 7: Testing | 3 hours | Test scenarios, validation |
| Phase 8: GitHub Commit | 30 min | Commit code, Update Set |
| Phase 9: Demo Prep | 2 hours | Demo incident, practice |
| Phase 10: Documentation | 1 hour | Final docs, checklist |
| **TOTAL** | **~20 hours** | **Complete implementation** |

---

## Success Criteria

Your project is complete when:

✅ ServiceNow application is fully functional
✅ Generate Postmortem button appears on resolved P1 incidents
✅ AI generates comprehensive postmortem in <30 seconds
✅ All 7 sections are populated with relevant content
✅ Engineer can review and edit content
✅ One-click publish to Knowledge Base works
✅ KB articles are searchable
✅ Code is committed to GitHub
✅ Update Set is exported
✅ Demo runs smoothly in 2-3 minutes
✅ Documentation is complete

---

## Next Steps After Completion

1. **Present Demo** - Show to judges/stakeholders
2. **Gather Feedback** - Collect user feedback
3. **Iterate** - Improve based on feedback
4. **Scale** - Extend to P2/P3 incidents
5. **Enhance** - Add more AI features
6. **Deploy** - Roll out to production

---

## Support & Resources

**Documentation:**
- README.md - Project overview
- planning.md - Detailed implementation plan
- QUICKSTART.md - 30-minute quick start
- docs/installation.md - Installation guide
- docs/configuration.md - Configuration guide

**ServiceNow Resources:**
- Developer Portal: https://developer.servicenow.com/
- Now Assist Docs: https://docs.servicenow.com/
- Community: https://www.servicenow.com/community/

**Project Resources:**
- GitHub Repository: [Your repo URL]
- Demo Video: [If created]
- Team Contact: [Your contact info]

---

**🎉 Congratulations! You're ready to build and demo your AI Incident Postmortem Generator!**

**Good luck with your project! 🚀**
