// Evidence service for managing evidence data
import apiService from './api';

const EVIDENCE_ENDPOINTS = {
  GET_ALL: '/evidence',
  GET_BY_ID: (id) => `/evidence/${id}`,
  CREATE: '/evidence',
  UPDATE: (id) => `/evidence/${id}`,
  DELETE: (id) => `/evidence/${id}`,
  UPLOAD_FILE: '/evidence/upload',
  BULK_UPLOAD: '/evidence/bulk-upload',
  GET_BY_DOMAIN: (domain) => `/evidence/domain/${domain}`,
  GET_BY_STATEMENT: (statementId) => `/evidence/statement/${statementId}`,
};

const evidenceService = {
  // Get all evidence items with optional filtering
  getAllEvidence: async (filters = {}) => {
    try {
      return await apiService.get(EVIDENCE_ENDPOINTS.GET_ALL, filters);
    } catch (error) {
      console.error('Error fetching evidence:', error);
      throw error;
    }
  },

  // Get evidence by ID
  getEvidenceById: async (id) => {
    try {
      return await apiService.get(EVIDENCE_ENDPOINTS.GET_BY_ID(id));
    } catch (error) {
      console.error(`Error fetching evidence with ID ${id}:`, error);
      throw error;
    }
  },

  // Create new evidence
  createEvidence: async (evidenceData) => {
    try {
      return await apiService.post(EVIDENCE_ENDPOINTS.CREATE, evidenceData);
    } catch (error) {
      console.error('Error creating evidence:', error);
      throw error;
    }
  },

  // Update existing evidence
  updateEvidence: async (id, evidenceData) => {
    try {
      return await apiService.put(EVIDENCE_ENDPOINTS.UPDATE(id), evidenceData);
    } catch (error) {
      console.error(`Error updating evidence with ID ${id}:`, error);
      throw error;
    }
  },

  // Delete evidence
  deleteEvidence: async (id) => {
    try {
      return await apiService.delete(EVIDENCE_ENDPOINTS.DELETE(id));
    } catch (error) {
      console.error(`Error deleting evidence with ID ${id}:`, error);
      throw error;
    }
  },

  // Upload file attachment for evidence
  uploadFile: async (file, evidenceId) => {
    try {
      // Create form data for file upload
      const formData = new FormData();
      formData.append('file', file);
      if (evidenceId) {
        formData.append('evidenceId', evidenceId);
      }

      // Custom config for file upload
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      // Use axios directly for file upload
      const response = await apiService.post(EVIDENCE_ENDPOINTS.UPLOAD_FILE, formData, config);
      return response;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  },

  // Bulk upload evidence items
  bulkUpload: async (files, metadata = {}) => {
    try {
      const formData = new FormData();
      
      // Append each file to form data
      files.forEach((file, index) => {
        formData.append(`files[${index}]`, file);
      });
      
      // Add metadata as JSON string
      formData.append('metadata', JSON.stringify(metadata));

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      return await apiService.post(EVIDENCE_ENDPOINTS.BULK_UPLOAD, formData, config);
    } catch (error) {
      console.error('Error with bulk upload:', error);
      throw error;
    }
  },

  // Get evidence by CQC domain
  getEvidenceByDomain: async (domain, filters = {}) => {
    try {
      return await apiService.get(EVIDENCE_ENDPOINTS.GET_BY_DOMAIN(domain), filters);
    } catch (error) {
      console.error(`Error fetching evidence for domain ${domain}:`, error);
      throw error;
    }
  },

  // Get evidence by quality statement ID
  getEvidenceByStatement: async (statementId, filters = {}) => {
    try {
      return await apiService.get(EVIDENCE_ENDPOINTS.GET_BY_STATEMENT(statementId), filters);
    } catch (error) {
      console.error(`Error fetching evidence for statement ${statementId}:`, error);
      throw error;
    }
  },
};

export default evidenceService;