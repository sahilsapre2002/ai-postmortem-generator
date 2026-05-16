# Test Scenarios for AI Incident Postmortem Generator

## Overview
This document outlines test scenarios to validate the functionality of the AI Incident Postmortem Generator.

---

## Test Scenario 1: Basic P1 Incident

### Objective
Verify that the system can generate a postmortem for a simple P1 incident with minimal data.

### Prerequisites
- ServiceNow instance with application installed
- Now Assist activated
- Knowledge Base configured

### Test Data
- **Incident Number:** INC0010001
- **Priority:** 1 - Critical
- **State:** Resolved
- **Short Description:** "Database connection timeout"
- **Comments:** 2-3 basic comments
- **Resolution:** "Restarted database service"

### Steps
1. Create incident with test data
2. Resolve the incident
3. Click "Generate Postmortem" button
4. Wait for generation to complete
5. Review generated content

### Expected Results
- ✅ Postmortem generates within 30 seconds
- ✅ All sections are populated
- ✅ Executive summary is coherent
- ✅ Timeline matches incident history
- ✅ Root cause is identified
- ✅ Action items are present

### Pass/Fail Criteria
- **Pass:** All sections populated with relevant content
- **Fail:** Missing sections or irrelevant content

---

## Test Scenario 2: Complex Multi-CI Incident

### Objective
Verify CMDB integration and impact assessment for incidents affecting multiple CIs.

### Prerequisites
- CMDB configured with CI relationships
- Multiple CIs linked to incident

### Test Data
- **Incident Number:** INC0010002
- **Priority:** 1 - Critical
- **Affected CIs:**
  - PROD-DB-01 (Database Server)
  - WEB-APP-01 (Application Server)
  - WEB-APP-02 (Application Server)
  - LOAD-BAL-01 (Load Balancer)
- **Comments:** 10+ comments from multiple teams
- **Duration:** 2+ hours

### Steps
1. Create incident with multiple CI relationships
2. Add comments from different users
3. Update state multiple times
4. Resolve incident
5. Generate postmortem
6. Verify CMDB data in impact assessment

### Expected Results
- ✅ All affected CIs listed in impact assessment
- ✅ CI relationships analyzed correctly
- ✅ Multiple team contributions reflected
- ✅ Timeline shows all state changes
- ✅ Impact scope accurately described

### Pass/Fail Criteria
- **Pass:** CMDB data correctly integrated, all CIs mentioned
- **Fail:** Missing CIs or incorrect relationships

---

## Test Scenario 3: Incident with Extensive History

### Objective
Test system performance with large amounts of data.

### Test Data
- **Comments:** 50+ comments
- **Work Notes:** 30+ work notes
- **State Changes:** 10+ state changes
- **Duration:** 8+ hours
- **Attachments:** Multiple files

### Steps
1. Create incident with extensive history
2. Add many comments and work notes
3. Change state multiple times
4. Generate postmortem
5. Measure generation time
6. Verify all data processed

### Expected Results
- ✅ Generation completes within 60 seconds
- ✅ Timeline is comprehensive but not overwhelming
- ✅ Key events are highlighted
- ✅ No data loss or truncation
- ✅ Performance remains acceptable

### Pass/Fail Criteria
- **Pass:** Completes in <60s, all key data included
- **Fail:** Timeout, missing data, or poor performance

---

## Test Scenario 4: Minimal Data Incident

### Objective
Test fallback behavior when incident has minimal information.

### Test Data
- **Comments:** 0-1 comments
- **Work Notes:** None
- **CMDB:** No linked CIs
- **Resolution Notes:** Brief or empty

### Steps
1. Create minimal incident
2. Resolve with minimal data
3. Generate postmortem
4. Review fallback content

### Expected Results
- ✅ System handles gracefully
- ✅ Template sections present
- ✅ Prompts for manual completion
- ✅ No errors or crashes
- ✅ User can still edit and publish

### Pass/Fail Criteria
- **Pass:** Generates template, no errors
- **Fail:** Crashes or shows error messages

---

## Test Scenario 5: Knowledge Base Publishing

### Objective
Verify end-to-end workflow including KB publishing.

### Steps
1. Generate postmortem for resolved P1
2. Review generated content
3. Make minor edits
4. Click "Publish to KB"
5. Navigate to Knowledge Base
6. Search for published article
7. Verify article content

### Expected Results
- ✅ Article published successfully
- ✅ All sections transferred correctly
- ✅ Article is searchable
- ✅ Proper categorization
- ✅ Metadata correct (author, date, etc.)

### Pass/Fail Criteria
- **Pass:** Article published and searchable
- **Fail:** Publishing fails or article not found

---

## Test Scenario 6: Edit and Regenerate

### Objective
Test the ability to edit and regenerate postmortems.

### Steps
1. Generate initial postmortem
2. Make edits to content
3. Save edits
4. Click "Regenerate" button
5. Verify behavior

### Expected Results
- ✅ Edits are saved
- ✅ User warned before regeneration
- ✅ Can choose to keep or discard edits
- ✅ Regeneration works correctly

### Pass/Fail Criteria
- **Pass:** Edit functionality works, regeneration option available
- **Fail:** Edits lost or regeneration fails

---

## Test Scenario 7: Permissions and Security

### Objective
Verify role-based access control.

### Test Users
- **Admin:** Full access
- **ITIL User:** Can generate and publish
- **Read-Only User:** Can view only

### Steps
1. Test with each user role
2. Verify button visibility
3. Test generation permissions
4. Test publishing permissions
5. Verify KB access

### Expected Results
- ✅ Admins have full access
- ✅ ITIL users can generate/publish
- ✅ Read-only users cannot generate
- ✅ Proper error messages for unauthorized actions

### Pass/Fail Criteria
- **Pass:** Permissions enforced correctly
- **Fail:** Unauthorized access or missing permissions

---

## Test Scenario 8: Error Handling

### Objective
Test system behavior when errors occur.

### Error Conditions to Test
1. Now Assist API unavailable
2. Invalid incident sys_id
3. Network timeout
4. KB publishing failure
5. Insufficient permissions

### Steps
1. Simulate each error condition
2. Attempt to generate postmortem
3. Observe error handling
4. Verify user feedback

### Expected Results
- ✅ Graceful error handling
- ✅ Clear error messages
- ✅ Fallback to template when AI fails
- ✅ No data loss
- ✅ System remains stable

### Pass/Fail Criteria
- **Pass:** All errors handled gracefully
- **Fail:** Crashes, unclear errors, or data loss

---

## Test Scenario 9: Performance Testing

### Objective
Measure system performance under load.

### Test Conditions
- Generate 10 postmortems simultaneously
- Measure response times
- Monitor system resources

### Metrics to Collect
- Average generation time
- Peak generation time
- System CPU/memory usage
- API response times

### Expected Results
- ✅ Average time < 30 seconds
- ✅ Peak time < 60 seconds
- ✅ No system degradation
- ✅ Concurrent requests handled

### Pass/Fail Criteria
- **Pass:** Performance within acceptable limits
- **Fail:** Timeouts or system degradation

---

## Test Scenario 10: Integration Testing

### Objective
Verify integration with all ServiceNow modules.

### Modules to Test
- Incident Management
- Knowledge Management
- CMDB
- Flow Designer
- Now Assist

### Steps
1. Test data flow between modules
2. Verify API integrations
3. Test Flow Designer workflows
4. Validate CMDB queries
5. Confirm KB integration

### Expected Results
- ✅ All integrations working
- ✅ Data flows correctly
- ✅ No integration errors
- ✅ Workflows execute properly

### Pass/Fail Criteria
- **Pass:** All integrations functional
- **Fail:** Any integration failure

---

## Regression Testing Checklist

After any code changes, verify:

- [ ] Basic postmortem generation works
- [ ] CMDB integration intact
- [ ] KB publishing functional
- [ ] UI buttons visible and working
- [ ] Permissions enforced
- [ ] Error handling works
- [ ] Performance acceptable
- [