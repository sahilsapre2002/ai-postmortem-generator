# AI Incident Postmortem Generator - Implementation Plan

## Project Overview
**Project Name:** AI Incident Postmortem Generator
**Category:** IT Ops | Now Assist (Generative) + Incident History
**Goal:** Automate the creation of postmortem documents for P1 incidents using ServiceNow's Now Assist

## Problem Statement
Writing postmortems after P1 incidents is time-consuming (2-3 hours) and often deprioritized, leading to lost institutional knowledge. This solution automates the process to take only seconds.

## Solution Architecture
The system will:
1. Detect when a P1 incident is resolved
2. Use Now Assist to analyze incident history, comments, CMDB data, and resolution notes
3. Generate a structured postmortem document
4. Allow engineer review and editing
5. One-click publish to Knowledge Base

---

## Implementation Plan

### Phase 1: ServiceNow Instance Setup & Configuration

#### 1.1 ServiceNow Instance Access
- **Requirement:** Personal Developer Instance (PDI) or company instance
- **How to get PDI:**
  - Visit: https://developer.servicenow.com/
  - Sign up for free developer account
  - Request a Personal Developer Instance
  - Instance URL format: `https://[instance-name].service-now.com`

#### 1.2 Required ServiceNow Modules/Plugins
- Incident Management (pre-installed)
- Now Assist for ITSM (requires activation)
- CMDB (Configuration Management Database)
- Knowledge Management
- Flow Designer
- Integration Hub (for external connections)

#### 1.3 ServiceNow Configuration Steps
1. **Enable Now Assist:**
   - Navigate to: Now Assist > Administration
   - Activate Now Assist for ITSM
   - Configure AI/ML settings

2. **Configure Incident Management:**
   - Set up P1 incident priority levels
   - Configure incident states (New, In Progress, Resolved, Closed)
   - Set up incident categories

3. **Configure Knowledge Base:**
   - Create knowledge base for postmortems
   - Set up article templates
   - Configure approval workflows

---

### Phase 2: Development Components

#### 2.1 ServiceNow Application Structure
```
AI Postmortem Generator/
├── Business Rules/
│   ├── Detect P1 Resolution
│   └── Trigger Postmortem Generation
├── UI Actions/
│   ├── Generate Postmortem Button
│   └── Publish to KB Button
├── Script Includes/
│   ├── PostmortemGenerator.js
│   ├── IncidentDataCollector.js
│   └── CMDBAnalyzer.js
├── Flow Designer Flows/
│   ├── Postmortem Generation Flow
│   └── KB Publishing Flow
├── UI Pages/
│   └── Postmortem Review Page
└── Knowledge Templates/
    └── Postmortem Template
```

#### 2.2 Core Components to Build

**A. Business Rule: "Detect P1 Resolution"**
- **When:** After Update on Incident table
- **Condition:** Priority = P1 AND State changes to Resolved
- **Action:** Display "Generate Postmortem" button

**B. UI Action: "Generate Postmortem"**
- **Location:** Incident form
- **Visibility:** Only for resolved P1 incidents
- **Action:** Calls PostmortemGenerator script

**C. Script Include: "PostmortemGenerator"**
```javascript
// Key functions:
- collectIncidentData()
- analyzeCMDBRelationships()
- extractTimeline()
- identifyRootCause()
- generatePostmortem()
- callNowAssist()
```

**D. Flow Designer: "Postmortem Generation Flow"**
- Trigger: UI Action click
- Steps:
  1. Collect incident data
  2. Query CMDB relationships
  3. Call Now Assist API
  4. Format postmortem document
  5. Present for review

**E. UI Page: "Postmortem Review"**
- Display generated postmortem
- Allow inline editing
- "Publish to KB" button
- "Regenerate" option

**F. Knowledge Article Template**
```
Title: [Incident Number] - [Short Description] Postmortem
Sections:
- Executive Summary
- Incident Timeline
- Root Cause Analysis
- Impact Assessment
- Resolution Steps
- Action Items
- Lessons Learned
```

---

### Phase 3: Now Assist Integration

#### 3.1 Now Assist Configuration
- **API Endpoint:** Use ServiceNow's Now Assist REST API
- **Prompt Engineering:** Create structured prompts for postmortem generation
- **Data Sources:** Configure access to:
  - Incident comments
  - Work notes
  - CMDB CI relationships
  - Related incidents
  - Resolution notes

#### 3.2 Prompt Template for Now Assist
```
Generate a comprehensive postmortem for the following P1 incident:

Incident Number: {incident_number}
Short Description: {short_description}
Priority: {priority}
Opened: {opened_at}
Resolved: {resolved_at}

Timeline:
{timeline_data}

Comments and Work Notes:
{comments}

CMDB Affected CIs:
{cmdb_data}

Resolution Notes:
{resolution_notes}

Please generate a structured postmortem including:
1. Executive Summary
2. Detailed Timeline
3. Root Cause Analysis
4. Impact Assessment
5. Resolution Steps
6. Action Items
7. Lessons Learned
```

---

### Phase 4: GitHub Repository Setup

#### 4.1 Repository Structure
```
ai-postmortem-generator/
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   ├── installation.md
│   ├── configuration.md
│   └── user-guide.md
├── src/
│   ├── business-rules/
│   ├── script-includes/
│   ├── ui-actions/
│   ├── ui-pages/
│   ├── flows/
│   └── templates/
├── update-sets/
│   └── AI_Postmortem_Generator_v1.xml
├── tests/
│   └── test-scenarios.md
└── demo/
    ├── demo-script.md
    └── screenshots/
```

#### 4.2 GitHub Repository Setup Steps
1. Create new repository on GitHub
2. Initialize with README
3. Add .gitignore for ServiceNow
4. Set up branch protection rules
5. Configure GitHub Actions (optional - for CI/CD)

---

### Phase 5: ServiceNow-GitHub Integration

#### 5.1 Source Control Integration Options

**Option A: ServiceNow Studio + Git Integration (Recommended)**
1. In ServiceNow, navigate to: System Applications > Studio
2. Open your application
3. Click "Source Control" > "Link to Source Control"
4. Configure Git repository:
   - Repository URL: `https://github.com/[username]/ai-postmortem-generator.git`
   - Branch: main
   - Credentials: GitHub Personal Access Token
5. Commit changes directly from Studio

**Option B: Update Sets + Manual Export**
1. Create Update Set in ServiceNow
2. Capture all changes in Update Set
3. Export Update Set as XML
4. Manually commit to GitHub
5. Document in README how to import

**Option C: ServiceNow CLI + Automation**
1. Install ServiceNow CLI: `npm install -g @servicenow/cli`
2. Configure connection to instance
3. Use CLI to pull/push changes
4. Automate with scripts

#### 5.2 Recommended Workflow
```
Development Flow:
1. Make changes in ServiceNow Studio
2. Test in PDI
3. Commit to Git from Studio (or export Update Set)
4. Push to GitHub
5. Create Pull Request
6. Review and merge
7. Deploy to other instances via Update Set
```

---

### Phase 6: Connecting ServiceNow Instance to GitHub

#### Method 1: ServiceNow Studio Git Integration (RECOMMENDED)

**Step-by-Step Instructions:**

1. **Prepare GitHub Repository**
   ```bash
   # Create repository on GitHub first
   # Get repository URL: https://github.com/[username]/ai-postmortem-generator.git
   ```

2. **Generate GitHub Personal Access Token**
   - Go to GitHub Settings > Developer Settings > Personal Access Tokens
   - Click "Generate new token (classic)"
   - Select scopes: `repo` (full control of private repositories)
   - Copy the token (save it securely!)

3. **Link ServiceNow to GitHub**
   - In ServiceNow: Navigate to **System Applications > Studio**
   - Select your application: "AI Postmortem Generator"
   - Click **Source Control** menu (top right)
   - Select **Link to Source Control**
   - Fill in details:
     - **URL:** `https://github.com/[username]/ai-postmortem-generator.git`
     - **Branch:** `main`
     - **Username:** Your GitHub username
     - **Password:** Your Personal Access Token
   - Click **Link**

4. **Commit Changes from ServiceNow**
   - After making changes in Studio
   - Click **Source Control > Commit**
   - Enter commit message
   - Click **Commit** - changes push to GitHub automatically

#### Method 2: Update Sets Export/Import

**For Manual GitHub Updates:**

1. **Create Update Set in ServiceNow**
   ```
   Navigate to: System Update Sets > Local Update Sets
   Click: New
   Name: "AI Postmortem Generator v1.0"
   Make it current
   ```

2. **Capture Changes**
   - All changes you make are automatically captured
   - When ready to export:
     - Navigate to your Update Set
     - Click **Export to XML**
     - Save the XML file

3. **Commit to GitHub**
   ```bash
   # In your local repository
   git add update-sets/AI_Postmortem_Generator_v1.xml
   git commit -m "Add postmortem generator update set"
   git push origin main
   ```

#### Method 3: ServiceNow CLI (Advanced)

**Installation:**
```bash
# Install Node.js first (if not installed)
# Then install ServiceNow CLI
npm install -g @servicenow/cli

# Verify installation
snc --version
```

**Configuration:**
```bash
# Configure your instance
snc configure profile set --profile dev_instance

# You'll be prompted for:
# - Instance URL: https://[instance-name].service-now.com
# - Username: admin
# - Password: [your password]
```

**Usage:**
```bash
# Pull application from ServiceNow
snc app pull --scope x_[company]_postmortem

# Make changes locally, then push back
snc app push --scope x_[company]_postmortem

# Sync with GitHub
git add .
git commit -m "Update from ServiceNow"
git push origin main
```

---

### Phase 7: Development Steps (Detailed Checklist)

#### Step 1: Environment Setup
- [ ] Request/access ServiceNow Personal Developer Instance
- [ ] Create GitHub account (if needed)
- [ ] Create GitHub repository: "ai-postmortem-generator"
- [ ] Install Git on local machine
- [ ] Generate GitHub Personal Access Token

#### Step 2: ServiceNow Initial Configuration
- [ ] Log into ServiceNow instance
- [ ] Activate required plugins (Now Assist, Knowledge Management)
- [ ] Create scoped application: "AI Postmortem Generator"
- [ ] Link ServiceNow Studio to GitHub repository
- [ ] Configure application properties

#### Step 3: Build Data Collection Components
- [ ] Create Script Include: "IncidentDataCollector"
  - Function to extract incident details
  - Function to get all comments and work notes
  - Function to build timeline from journal entries
- [ ] Create Script Include: "CMDBAnalyzer"
  - Function to get affected CIs
  - Function to analyze CI relationships
  - Function to identify impacted services

#### Step 4: Build Postmortem Generator
- [ ] Create Script Include: "PostmortemGenerator"
  - Function to call Now Assist API
  - Function to format AI response
  - Function to structure postmortem document
  - Error handling and fallback logic
- [ ] Create prompt template for Now Assist
- [ ] Test AI generation with sample data

#### Step 5: Build User Interface Components
- [ ] Create UI Action: "Generate Postmortem"
  - Add button to Incident form
  - Set visibility conditions (P1, Resolved)
  - Wire up to PostmortemGenerator
- [ ] Create UI Page: "Postmortem Review"
  - Display generated content
  - Add editing capabilities
  - Add "Publish" and "Regenerate" buttons
- [ ] Style UI components

#### Step 6: Build Business Logic
- [ ] Create Business Rule: "Detect P1 Resolution"
  - Trigger on Incident state change
  - Check if P1 and Resolved
  - Show notification/button
- [ ] Add validation logic
- [ ] Add error handling

#### Step 7: Build Flow Designer Workflows
- [ ] Create Flow: "Generate Postmortem Flow"
  - Add trigger (UI Action)
  - Add data collection steps
  - Add Now Assist integration
  - Add formatting steps
- [ ] Create Flow: "Publish to KB Flow"
  - Create knowledge article
  - Populate template
  - Set categories and tags
  - Publish article

#### Step 8: Knowledge Base Integration
- [ ] Create KB category: "Incident Postmortems"
- [ ] Create KB template: "Postmortem Template"
- [ ] Configure article structure
- [ ] Set up search keywords
- [ ] Test KB publishing

#### Step 9: Testing
- [ ] Create test P1 incident with rich data
- [ ] Test postmortem generation
- [ ] Verify all sections are populated
- [ ] Test editing functionality
- [ ] Test KB publishing
- [ ] Test error scenarios
- [ ] Performance testing

#### Step 10: Documentation
- [ ] Write comprehensive README.md
- [ ] Create installation guide
- [ ] Document configuration steps
- [ ] Create user guide with screenshots
- [ ] Document API integration details
- [ ] Add troubleshooting section

#### Step 11: GitHub Repository Organization
- [ ] Export Update Set from ServiceNow
- [ ] Commit Update Set to GitHub
- [ ] Add all source code files
- [ ] Create folder structure
- [ ] Add .gitignore file
- [ ] Add LICENSE file
- [ ] Push all changes to GitHub

#### Step 12: Demo Preparation
- [ ] Create demo script
- [ ] Prepare demo incident with realistic data
- [ ] Practice demo flow
- [ ] Take screenshots/record video
- [ ] Prepare presentation slides
- [ ] Create before/after comparison

---

### Phase 8: Demo Script

#### Demo Flow (2-3 minutes)

**1. Setup (10 seconds)**
- Show ServiceNow incident list
- "Here we have a critical P1 incident that just got resolved"
- Open the incident to show complexity (lots of comments, updates)

**2. The Problem (15 seconds)**
- "Traditionally, writing a postmortem for this would take 2-3 hours"
- "Engineers are exhausted after fighting the fire"
- "Often gets deprioritized, knowledge is lost"

**3. The Magic Moment (30 seconds)**
- Click "Generate Postmortem" button
- "Watch as Now Assist analyzes the entire incident history..."
- Show loading/processing indicator
- "...all comments, CMDB relationships, resolution notes..."
- Postmortem appears fully drafted

**4. Review Generated Content (30 seconds)**
- Scroll through generated postmortem:
  - **Executive Summary:** "Clear, concise overview"
  - **Timeline:** "Automatically extracted from journal entries"
  - **Root Cause:** "AI identified the core issue"
  - **Impact Assessment:** "Pulled from CMDB relationships"
  - **Action Items:** "Specific, actionable next steps"
- "Engineer can review and edit if needed"
- Make a quick edit to show flexibility

**5. One-Click Publish (15 seconds)**
- Click "Publish to Knowledge Base"
- Show confirmation
- Navigate to Knowledge Base
- Show published article