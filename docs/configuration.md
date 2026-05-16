# Configuration Guide

## Overview

This guide walks you through configuring the AI Incident Postmortem Generator after installation.

---

## Step 1: ServiceNow Instance Setup

### 1.1 Get a Personal Developer Instance (PDI)

If you don't have a ServiceNow instance:

1. Visit: https://developer.servicenow.com/
2. Click **Sign Up** (or log in if you have an account)
3. Navigate to **Manage > Instance**
4. Click **Request Instance**
5. Select latest version (Vancouver or newer recommended)
6. Wait 2-5 minutes for instance provisioning
7. Note your instance URL: `https://[your-instance].service-now.com`

### 1.2 Access Your Instance

1. Go to your instance URL
2. Login with credentials from developer portal
3. You'll have admin access by default

---

## Step 2: Activate Required Plugins

### 2.1 Check Plugin Status

Navigate to: **System Definition > Plugins**

Search for and verify these plugins are **Active**:

| Plugin Name | Plugin ID | Status Required |
|------------|-----------|-----------------|
| Incident Management | com.snc.incident | Active (usually pre-installed) |
| Knowledge Management | com.snc.knowledge | Active |
| Flow Designer | com.glide.flow_designer | Active |
| CMDB | com.snc.cmdb | Active |
| Now Assist for ITSM | com.snc.now_assist.itsm | **Must Activate** |

### 2.2 Activate Now Assist for ITSM

1. In Plugins list, search: `now assist`
2. Find: **Now Assist for ITSM**
3. Click **Activate/Upgrade**
4. Review dependencies (will auto-install)
5. Click **Activate**
6. Wait 5-10 minutes for activation
7. Refresh your browser

**Note:** Now Assist may require additional licensing in production environments. PDIs usually have it available for development.

---

## Step 3: Configure Now Assist

### 3.1 Initial Setup

Navigate to: **Now Assist > Administration**

1. Click **Get Started** or **Configure**
2. Accept terms and conditions
3. Select **Incident Management** as enabled module
4. Click **Save**

### 3.2 Configure AI Settings

Navigate to: **Now Assist > Settings**

Configure the following:

| Setting | Recommended Value | Description |
|---------|------------------|-------------|
| Confidence Threshold | 0.7 | Minimum confidence for AI suggestions |
| Max Response Length | 2000 tokens | Maximum length of generated content |
| Enable Learning | Yes | Improves over time with usage |
| Language | English | Primary language for generation |

### 3.3 Test Now Assist

1. Navigate to any incident
2. Look for Now Assist icon/suggestions
3. If visible, Now Assist is working
4. If not, check plugin activation status

---

## Step 4: Configure Knowledge Management

### 4.1 Create Knowledge Base

Navigate to: **Knowledge > Administration > Knowledge Bases**

1. Click **New**
2. Fill in details:
   - **Title:** Incident Postmortems
   - **Description:** Automated postmortem documents for P1/P2 incidents
   - **Owner:** [Your name/team]
3. Click **Submit**

### 4.2 Create KB Category

Navigate to: **Knowledge > Administration > Categories**

1. Click **New**
2. Fill in:
   - **Label:** P1 Incidents
   - **Value:** p1_incidents
   - **Knowledge Base:** Incident Postmortems
3. Click **Submit**
4. Repeat for P2, P3 if needed

### 4.3 Configure KB Permissions

Navigate to your Knowledge Base record

1. Go to **Can Read** tab
   - Add role: `itil`
   - Add role: `admin`
2. Go to **Can Contribute** tab
   - Add role: `itil`
   - Add role: `x_[company]_postmortem.user`
3. Click **Update**

### 4.4 Create Article Template

Navigate to: **Knowledge > Administration > Templates**

1. Click **New**
2. Fill in:
   - **Name:** Postmortem Template
   - **Knowledge Base:** Incident Postmortems
   - **Template:**
   ```html
   <h2>Executive Summary</h2>
   <p>[Summary]</p>
   
   <h2>Incident Timeline</h2>
   <p>[Timeline]</p>
   
   <h2>Root Cause Analysis</h2>
   <p>[Root Cause]</p>
   
   <h2>Impact Assessment</h2>
   <p>[Impact]</p>
   
   <h2>Resolution Steps</h2>
   <p>[Resolution]</p>
   
   <h2>Action Items</h2>
   <p>[Actions]</p>
   
   <h2>Lessons Learned</h2>
   <p>[Lessons]</p>
   ```
3. Click **Submit**

---

## Step 5: Configure Incident Management

### 5.1 Verify Priority Levels

Navigate to: **Incident > Administration > Priority**

Ensure P1 priority exists:
- **Priority:** 1 - Critical
- **Name:** 1 - Critical
- **Sequence:** 1

### 5.2 Configure Incident States

Navigate to: **Incident > Administration > States**