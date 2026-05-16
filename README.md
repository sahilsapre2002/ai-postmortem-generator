# AI Incident Postmortem Generator

[![ServiceNow](https://img.shields.io/badge/ServiceNow-Compatible-green.svg)](https://www.servicenow.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## 🚀 Overview

The **AI Incident Postmortem Generator** is a ServiceNow application that automates the creation of postmortem documents for P1 incidents using Now Assist. It transforms a 2-3 hour manual task into a 10-second automated process, ensuring institutional knowledge is captured and preserved.

### Problem
Writing postmortems after P1 incidents is:
- Time-consuming (2-3 hours per incident)
- Often deprioritized by exhausted engineers
- Results in lost institutional knowledge
- Inconsistent in quality and format

### Solution
Once a P1 incident is resolved, Now Assist:
1. Reads the full ticket history and comments
2. Analyzes CMDB relationship data
3. Reviews resolution notes
4. Drafts a complete, structured postmortem in seconds
5. Allows engineer review and one-click publishing to Knowledge Base

## 📊 Business Impact

- **Time Savings:** 3-hour task → 10 seconds
- **Knowledge Retention:** Every major incident generates a KB article
- **Consistency:** Standardized postmortem format
- **Compliance:** Ensures postmortems are always completed

**Impact Score:** 95% | **Feasibility:** 88% | **Demo Wow Factor:** 96%

## 🎯 Features

- ✅ Automatic detection of resolved P1 incidents
- ✅ AI-powered postmortem generation using Now Assist
- ✅ Comprehensive timeline extraction from incident history
- ✅ CMDB relationship analysis for impact assessment
- ✅ Root cause identification
- ✅ Actionable recommendations
- ✅ In-app review and editing
- ✅ One-click publish to Knowledge Base
- ✅ Searchable knowledge articles

## 🏗️ Architecture

### ServiceNow Modules Used
- **Incident Management** - Core incident tracking
- **Now Assist for ITSM** - AI-powered content generation
- **CMDB** - Configuration item relationships
- **Knowledge Management** - Article publishing
- **Flow Designer** - Workflow automation

### Components
```
AI Postmortem Generator/
├── Business Rules/
│   └── Detect P1 Resolution
├── UI Actions/
│   ├── Generate Postmortem Button
│   └── Publish to KB Button
├── Script Includes/
│   ├── PostmortemGenerator
│   ├── IncidentDataCollector
│   └── CMDBAnalyzer
├── Flow Designer Flows/
│   ├── Postmortem Generation Flow
│   └── KB Publishing Flow
└── UI Pages/
    └── Postmortem Review Page
```

## 📋 Prerequisites

- ServiceNow instance (Personal Developer Instance or licensed)
- Now Assist for ITSM plugin activated
- Admin or developer role
- Knowledge Management configured
- Flow Designer access

## 🚀 Installation

### Option 1: Import Update Set (Recommended)

1. Download the latest update set from [Releases](../../releases)
2. In ServiceNow, navigate to: **System Update Sets > Retrieved Update Sets**
3. Click **Import Update Set from XML**
4. Upload the XML file
5. Click on the imported update set
6. Click **Preview Update Set**
7. Resolve any conflicts
8. Click **Commit Update Set**

### Option 2: Clone from GitHub

1. Clone this repository:
   ```bash
   git clone https://github.com/[username]/ai-postmortem-generator.git
   ```

2. In ServiceNow Studio:
   - Navigate to **System Applications > Studio**
   - Create new application: "AI Postmortem Generator"
   - Link to source control (see [Configuration Guide](docs/configuration.md))

## ⚙️ Configuration

### 1. Enable Now Assist
```
Navigate to: Now Assist > Administration
- Activate Now Assist for ITSM
- Configure AI/ML settings
- Test connection
```

### 2. Configure Knowledge Base
```
Navigate to: Knowledge > Administration > Knowledge Bases
- Create KB: "Incident Postmortems"
- Set up categories
- Configure permissions
```

### 3. Set Up Incident Priorities
```
Navigate to: Incident > Administration > Priority
- Ensure P1 priority exists
- Configure escalation rules
```

For detailed configuration steps, see [Configuration Guide](docs/configuration.md).

## 📖 Usage

### For Engineers

1. **Resolve a P1 Incident**
   - Work on and resolve the incident as normal
   - Change state to "Resolved"

2. **Generate Postmortem**
   - Click the **"Generate Postmortem"** button
   - Wait 10-30 seconds for AI generation
   - Review the generated content

3. **Review and Edit**
   - Read through all sections
   - Make any necessary edits
   - Add additional context if needed

4. **Publish to Knowledge Base**
   - Click **"Publish to KB"**
   - Article is immediately searchable
   - Team can learn from the incident

### Postmortem Structure

Generated postmortems include:
- **Executive Summary** - High-level overview
- **Incident Timeline** - Chronological events
- **Root Cause Analysis** - What went wrong and why
- **Impact Assessment** - Affected systems and users
- **Resolution Steps** - How it was fixed
- **Action Items** - Preventive measures
- **Lessons Learned** - Key takeaways

## 🎬 Demo

### Quick Demo Script (2-3 minutes)

1. **Show the Problem** (15s)
   - Display a resolved P1 incident with extensive history
   - Mention the 2-3 hour manual effort typically required

2. **The Magic** (30s)
   - Click "Generate Postmortem"
   - Watch AI analyze incident data
   - Postmortem appears fully drafted

3. **Review Quality** (30s)
   - Scroll through generated sections
   - Highlight accuracy and completeness
   - Make a quick edit to show flexibility

4. **Publish** (15s)
   - One-click publish to Knowledge Base
   - Show searchable article

5. **Impact** (20s)
   - "3 hours → 10 seconds"
   - "Every P1 now generates knowledge"
   - "Engineers love it"

## 🧪 Testing

### Test Scenarios

1. **Basic P1 Incident**
   - Create simple P1 incident
   - Add comments and resolution
   - Generate postmortem
   - Verify all sections populated

2. **Complex Multi-CI Incident**
   - Create incident affecting multiple CIs
   - Add CMDB relationships
   - Generate postmortem
   - Verify impact assessment accuracy

3. **Edge Cases**
   - Incident with minimal data
   - Incident with no CMDB data
   - Very long incident history
   - Special characters in comments

For detailed test cases, see [Test Scenarios](tests/test-scenarios.md).

## 📚 Documentation

- [Installation Guide](docs/installation.md)
- [Configuration Guide](docs/configuration.md)
- [User Guide](docs/user-guide.md)
- [API Documentation](docs/api-documentation.md)
- [Troubleshooting](docs/troubleshooting.md)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Awards & Recognition

- **Impact Score:** 95/100
- **Feasibility Score:** 88/100
- **Demo Wow Factor:** 96/100

## 👥 Team

- **Project Lead:** [Your Name]
- **Developers:** [Team Members]
- **ServiceNow Architect:** [Architect Name]

## 📞 Support

For issues, questions, or suggestions:
- Open an [Issue](../../issues)
- Contact: [your-email@example.com]
- ServiceNow Community: [Link to community post]

## 🔗 Links

- [ServiceNow Developer Portal](https://developer.servicenow.com/)
- [Now Assist Documentation](https://docs.servicenow.com/)
- [Project Wiki](../../wiki)

---

**Made with ❤️ for ServiceNow engineers who deserve better tools**
