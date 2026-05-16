# Installation Guide

## Prerequisites

Before installing the AI Incident Postmortem Generator, ensure you have:

### ServiceNow Instance Requirements
- ✅ ServiceNow instance (Personal Developer Instance or licensed instance)
- ✅ Admin or developer role access
- ✅ ServiceNow version: Tokyo or later (recommended: Vancouver or newer)

### Required Plugins
- ✅ Incident Management (com.snc.incident) - Usually pre-installed
- ✅ Now Assist for ITSM (com.snc.now_assist.itsm)
- ✅ Knowledge Management (com.snc.knowledge)
- ✅ Flow Designer (com.glide.flow_designer)
- ✅ CMDB (com.snc.cmdb)

## Installation Methods

### Method 1: Import Update Set (Recommended for Quick Start)

#### Step 1: Download Update Set
1. Go to the [Releases](https://github.com/[username]/ai-postmortem-generator/releases) page
2. Download the latest `AI_Postmortem_Generator_v1.xml` file

#### Step 2: Import to ServiceNow
1. Log into your ServiceNow instance
2. Navigate to: **System Update Sets > Retrieved Update Sets**
3. Click **Import Update Set from XML**
4. Choose the downloaded XML file
5. Click **Upload**

#### Step 3: Preview Update Set
1. Click on the imported update set name
2. Click **Preview Update Set**
3. Wait for preview to complete
4. Review any warnings or errors
5. Resolve conflicts if any (usually accept incoming changes)

#### Step 4: Commit Update Set
1. Click **Commit Update Set**
2. Wait for commit to complete
3. Verify no errors occurred

#### Step 5: Verify Installation
1. Navigate to: **System Applications > My Company Applications**
2. Look for "AI Postmortem Generator"
3. Click on it to open in Studio
4. Verify all components are present

### Method 2: Clone from GitHub (For Development)

#### Step 1: Set Up ServiceNow Studio
1. In ServiceNow, navigate to: **System Applications > Studio**
2. Click **Create Application**
3. Fill in details:
   - **Name:** AI Postmortem Generator
   - **Scope:** x_[company]_postmortem (auto-generated)
4. Click **Create**

#### Step 2: Link to Source Control
1. In Studio, click **Source Control** menu
2. Select **Link to Source Control**
3. Enter repository details:
   - **URL:** `https://github.com/[username]/ai-postmortem-generator.git`
   - **Branch:** main
   - **Credential:** Use GitHub Personal Access Token
4. Click **Link**

#### Step 3: Import from Repository
1. Click **Source Control > Import from Source Control**
2. Select branch: main
3. Click **Import**
4. Wait for import to complete

#### Step 4: Apply Changes
1. Review imported files
2. Click **Apply Remote Changes**
3. Resolve any conflicts
4. Verify all components loaded

## Post-Installation Configuration

### 1. Activate Required Plugins

If plugins are not already active:

```
Navigate to: System Definition > Plugins
Search for and activate:
- Now Assist for ITSM
- Knowledge Management (if not active)
- Flow Designer (if not active)
```

### 2. Configure Now Assist

```
Navigate to: Now Assist > Administration
1. Click "Activate Now Assist"
2. Accept terms and conditions
3. Configure AI settings:
   - Enable for Incident Management
   - Set confidence threshold: 0.7 (recommended)
4. Test connection
```

### 3. Set Up Knowledge Base

```
Navigate to: Knowledge > Administration > Knowledge Bases
1. Create new Knowledge Base:
   - Name: "Incident Postmortems"
   - Description: "Automated postmortem documents"
2. Configure:
   - Enable article versioning
   - Set up approval workflow (optional)
   - Configure categories
3. Set permissions:
   - Read: itil
   - Write: itil, admin
```

### 4. Configure Application Properties

```
Navigate to: System Applications > Studio
Open: AI Postmortem Generator
Go to: Application Properties

Set the following:
- KB Category: [Select "Incident Postmortems"]
- Auto-publish: false (require review)
- Include CMDB data: true
- Max timeline entries: 50
```

### 5. Grant User Roles

Ensure users have appropriate roles:

```
Navigate to: User Administration > Users
For each user who will use the app:
1. Add roles:
   - x_[company]_postmortem.user (basic usage)
   - x_[company]_postmortem.admin (configuration)
   - knowledge (to publish articles)
```

## Verification Steps

### Test Installation