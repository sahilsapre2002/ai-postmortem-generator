/**
 * IncidentDataCollector Script Include
 * 
 * Collects and organizes incident data for postmortem generation
 * Extracts timeline, comments, and incident details
 * 
 * @class IncidentDataCollector
 */

var IncidentDataCollector = Class.create();
IncidentDataCollector.prototype = {
    
    initialize: function() {
        // Constructor
    },
    
    /**
     * Collect all relevant data from an incident
     * 
     * @param {string} incidentSysId - Sys ID of the incident
     * @returns {object} Incident data object
     */
    collectData: function(incidentSysId) {
        var incident = new GlideRecord('incident');
        
        if (!incident.get(incidentSysId)) {
            gs.error('IncidentDataCollector: Incident not found - ' + incidentSysId);
            return null;
        }
        
        return {
            sys_id: incident.getValue('sys_id'),
            number: incident.getValue('number'),
            short_description: incident.getValue('short_description'),
            description: incident.getValue('description'),
            priority: incident.getDisplayValue('priority'),
            state: incident.getDisplayValue('state'),
            opened_at: incident.getValue('opened_at'),
            resolved_at: incident.getValue('resolved_at'),
            closed_at: incident.getValue('closed_at'),
            caller: incident.getDisplayValue('caller_id'),
            assigned_to: incident.getDisplayValue('assigned_to'),
            assignment_group: incident.getDisplayValue('assignment_group'),
            category: incident.getDisplayValue('category'),
            subcategory: incident.getDisplayValue('subcategory'),
            close_notes: incident.getValue('close_notes'),
            resolution_code: incident.getDisplayValue('resolution_code'),
            comments: this._getComments(incidentSysId),
            work_notes: this._getWorkNotes(incidentSysId)
        };
    },
    
    /**
     * Build timeline from incident journal entries
     * 
     * @param {string} incidentSysId - Sys ID of the incident
     * @returns {array} Array of timeline entries
     */
    buildTimeline: function(incidentSysId) {
        var timeline = [];
        
        // Get journal entries (sys_journal_field)
        var journal = new GlideRecord('sys_journal_field');
        journal.addQuery('element_id', incidentSysId);
        journal.addQuery('element', 'IN', 'comments,work_notes,state,assigned_to');
        journal.orderBy('sys_created_on');
        journal.query();
        
        while (journal.next()) {
            var entry = {
                timestamp: journal.getValue('sys_created_on'),
                display_time: new GlideDateTime(journal.getValue('sys_created_on')).getDisplayValue(),
                user: journal.getDisplayValue('sys_created_by'),
                field: journal.getValue('element'),
                entry: journal.getValue('value')
            };
            
            // Format entry based on field type
            if (entry.field == 'state') {
                entry.entry = 'State changed to: ' + entry.entry;
            } else if (entry.field == 'assigned_to') {
                entry.entry = 'Assigned to: ' + entry.entry;
            }
            
            timeline.push(entry);
        }
        
        return timeline;
    },
    
    /**
     * Get all comments from incident
     * 
     * @param {string} incidentSysId - Sys ID of the incident
     * @returns {string} Concatenated comments
     */
    _getComments: function(incidentSysId) {
        var comments = [];
        
        var journal = new GlideRecord('sys_journal_field');
        journal.addQuery('element_id', incidentSysId);
        journal.addQuery('element', 'comments');
        journal.orderBy('sys_created_on');
        journal.query();
        
        while (journal.next()) {
            var timestamp = new GlideDateTime(journal.getValue('sys_created_on')).getDisplayValue();
            var user = journal.getDisplayValue('sys_created_by');
            var value = journal.getValue('value');
            
            comments.push('[' + timestamp + '] ' + user + ': ' + value);
        }
        
        return comments.join('\n');
    },
    
    /**
     * Get all work notes from incident
     * 
     * @param {string} incidentSysId - Sys ID of the incident
     * @returns {string} Concatenated work notes
     */
    _getWorkNotes: function(incidentSysId) {
        var workNotes = [];
        
        var journal = new GlideRecord('sys_journal_field');
        journal.addQuery('element_id', incidentSysId);
        journal.addQuery('element', 'work_notes');
        journal.orderBy('sys_created_on');
        journal.query();
        
        while (journal.next()) {
            var timestamp = new GlideDateTime(journal.getValue('sys_created_on')).getDisplayValue();
            var user = journal.getDisplayValue('sys_created_by');
            var value = journal.getValue('value');
            
            workNotes.push('[' + timestamp + '] ' + user + ': ' + value);
        }
        
        return workNotes.join('\n');
    },
    
    type: 'IncidentDataCollector'
};
