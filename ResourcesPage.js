import React, { useState } from 'react';
import { 
    MessageSquare, 
    Users2, 
    Link, 
    Eye, 
    FileBadge, 
    TrendingUp, 
    Download,
    Filter,
    Search,
    FileText,
    Star,
    CheckCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
    generateFeedbackFormPDF, 
    generateComplaintsLogPDF, 
    generateStaffSupervisionPDF, 
    generateClinicalAuditPDF, 
    generateIncidentLogPDF, 
    generateTrainingTrackerPDF, 
    generatePatientSurveyTemplatePDF, 
    generateMeetingMinutesPDF, 
    generateObservationChecklistPDF, 
    generateSafeguardingLogPDF, 
    generateRiskRegisterPDF 
} from '../utils/pdfGenerator';

export const evidenceCategories = {
    // Safe Domain Categories
    safe_peopleExperience: {
        name: "Safe - People's Experience",
        domain: "Safe",
        icon: MessageSquare,
        description: "Feedback from service users, families, and advocates about safety culture and protection.",
        color: "bg-gradient-to-br from-red-50 to-red-100 text-red-800 border-red-200",
        iconColor: "text-red-600",
        gradient: "from-red-500 to-red-600"
    },
    safe_staffAndLeaders: {
        name: "Safe - Staff & Leaders",
        domain: "Safe",
        icon: Users2,
        description: "Staff surveys, leadership visibility in safety, and safeguarding training records.",
        color: "bg-gradient-to-br from-red-50 to-red-100 text-red-800 border-red-200",
        iconColor: "text-red-600",
        gradient: "from-red-500 to-red-600"
    },
    safe_processes: {
        name: "Safe - Processes",
        domain: "Safe",
        icon: FileBadge,
        description: "Safety policies, risk assessments, safeguarding procedures, and audit processes.",
        color: "bg-gradient-to-br from-red-50 to-red-100 text-red-800 border-red-200",
        iconColor: "text-red-600",
        gradient: "from-red-500 to-red-600"
    },
    safe_outcomes: {
        name: "Safe - Outcomes",
        domain: "Safe",
        icon: TrendingUp,
        description: "Safety incident data, audit results, and performance metrics showing protection measures.",
        color: "bg-gradient-to-br from-red-50 to-red-100 text-red-800 border-red-200",
        iconColor: "text-red-600",
        gradient: "from-red-500 to-red-600"
    },
    
    // Effective Domain Categories
    effective_peopleExperience: {
        name: "Effective - People's Experience",
        domain: "Effective",
        icon: MessageSquare,
        description: "Feedback about assessment processes, care planning, and treatment effectiveness.",
        color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-800 border-blue-200",
        iconColor: "text-blue-600",
        gradient: "from-blue-500 to-blue-600"
    },
    effective_staffAndLeaders: {
        name: "Effective - Staff & Leaders",
        domain: "Effective",
        icon: Users2,
        description: "Staff training on evidence-based practice, clinical supervision, and multi-disciplinary working.",
        color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-800 border-blue-200",
        iconColor: "text-blue-600",
        gradient: "from-blue-500 to-blue-600"
    },
    effective_processes: {
        name: "Effective - Processes",
        domain: "Effective",
        icon: FileBadge,
        description: "Clinical pathways, assessment tools, care protocols, and quality assurance processes.",
        color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-800 border-blue-200",
        iconColor: "text-blue-600",
        gradient: "from-blue-500 to-blue-600"
    },
    effective_outcomes: {
        name: "Effective - Outcomes",
        domain: "Effective",
        icon: TrendingUp,
        description: "Clinical outcomes, audit results of guideline adherence, and care effectiveness metrics.",
        color: "bg-gradient-to-br from-blue-50 to-blue-100 text-blue-800 border-blue-200",
        iconColor: "text-blue-600",
        gradient: "from-blue-500 to-blue-600"
    },
    
    // Caring Domain Categories
    caring_peopleExperience: {
        name: "Caring - People's Experience",
        domain: "Caring",
        icon: MessageSquare,
        description: "Feedback about dignity, respect, compassion, and feeling listened to and valued.",
        color: "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-200",
        iconColor: "text-emerald-600",
        gradient: "from-emerald-500 to-emerald-600"
    },
    caring_staffAndLeaders: {
        name: "Caring - Staff & Leaders",
        domain: "Caring",
        icon: Users2,
        description: "Staff training on communication, emotional intelligence, and workforce wellbeing support.",
        color: "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-200",
        iconColor: "text-emerald-600",
        gradient: "from-emerald-500 to-emerald-600"
    },
    caring_processes: {
        name: "Caring - Processes",
        domain: "Caring",
        icon: FileBadge,
        description: "Personalised care plans, communication preferences, and dignity-focused policies.",
        color: "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-200",
        iconColor: "text-emerald-600",
        gradient: "from-emerald-500 to-emerald-600"
    },
    caring_outcomes: {
        name: "Caring - Outcomes",
        domain: "Caring",
        icon: TrendingUp,
        description: "Patient experience measures, dignity audits, and compassionate care metrics.",
        color: "bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-800 border-emerald-200",
        iconColor: "text-emerald-600",
        gradient: "from-emerald-500 to-emerald-600"
    },
    
    // Responsive Domain Categories
    responsive_peopleExperience: {
        name: "Responsive - People's Experience",
        domain: "Responsive",
        icon: MessageSquare,
        description: "Feedback about access to services, meeting individual needs, and service flexibility.",
        color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-800 border-purple-200",
        iconColor: "text-purple-600",
        gradient: "from-purple-500 to-purple-600"
    },
    responsive_staffAndLeaders: {
        name: "Responsive - Staff & Leaders",
        domain: "Responsive",
        icon: Users2,
        description: "Staff training on equality, diversity, and meeting diverse needs of service users.",
        color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-800 border-purple-200",
        iconColor: "text-purple-600",
        gradient: "from-purple-500 to-purple-600"
    },
    responsive_processes: {
        name: "Responsive - Processes",
        domain: "Responsive",
        icon: FileBadge,
        description: "Access policies, complaints procedures, and service planning processes.",
        color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-800 border-purple-200",
        iconColor: "text-purple-600",
        gradient: "from-purple-500 to-purple-600"
    },
    responsive_outcomes: {
        name: "Responsive - Outcomes",
        domain: "Responsive",
        icon: TrendingUp,
        description: "Access metrics, waiting times, complaints resolution data, and service adaptation measures.",
        color: "bg-gradient-to-br from-purple-50 to-purple-100 text-purple-800 border-purple-200",
        iconColor: "text-purple-600",
        gradient: "from-purple-500 to-purple-600"
    },
    
    // Well-led Domain Categories
    wellled_peopleExperience: {
        name: "Well-led - People's Experience",
        domain: "Well-led",
        icon: MessageSquare,
        description: "Feedback about leadership visibility, culture, and involvement in service development.",
        color: "bg-gradient-to-br from-amber-50 to-amber-100 text-amber-800 border-amber-200",
        iconColor: "text-amber-600",
        gradient: "from-amber-500 to-amber-600"
    },
    wellled_staffAndLeaders: {
        name: "Well-led - Staff & Leaders",
        domain: "Well-led",
        icon: Users2,
        description: "Leadership development, staff surveys, freedom to speak up, and governance structures.",
        color: "bg-gradient-to-br from-amber-50 to-amber-100 text-amber-800 border-amber-200",
        iconColor: "text-amber-600",
        gradient: "from-amber-500 to-amber-600"
    },
    wellled_processes: {
        name: "Well-led - Processes",
        domain: "Well-led",
        icon: FileBadge,
        description: "Governance frameworks, risk management, quality improvement processes, and partnership agreements.",
        color: "bg-gradient-to-br from-amber-50 to-amber-100 text-amber-800 border-amber-200",
        iconColor: "text-amber-600",
        gradient: "from-amber-500 to-amber-600"
    },
    wellled_outcomes: {
        name: "Well-led - Outcomes",
        domain: "Well-led",
        icon: TrendingUp,
        description: "Performance dashboards, quality improvement results, financial sustainability, and innovation metrics.",
        color: "bg-gradient-to-br from-amber-50 to-amber-100 text-amber-800 border-amber-200",
        iconColor: "text-amber-600",
        gradient: "from-amber-500 to-amber-600"
    }
};

export const resourceTemplates = [
    // Safe Domain Templates
    {
        id: 'learning-culture-tracker',
        title: 'Safety Learning Culture Evidence Tracker',
        description: 'Track duty of candour records, incident learning, and safety improvements',
        category: 'safe_peopleExperience',
        domain: 'Safe',
        qualityStatements: ['S1'],
        guidance: ['Duty of candour records', 'Safety event investigations', 'Learning improvements', 'Staff feedback systems'],
        handler: generateFeedbackFormPDF,
        format: 'PDF'
    },
    {
        id: 'systems-pathways-audit',
        title: 'Safe Systems and Pathways Audit',
        description: 'Comprehensive audit template for care systems and transition protocols',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S2'],
        guidance: ['Risk assessments', 'Partner collaboration evidence', 'Transition protocols', 'System safety audits'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'safeguarding-evidence',
        title: 'Safeguarding Evidence Collection',
        description: 'Documentation templates for safeguarding policies, training, and referrals',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S3'],
        guidance: ['Safeguarding policies', 'Staff training records', 'Referral documentation', 'Safety feedback'],
        handler: generateSafeguardingLogPDF,
        format: 'PDF'
    },
    {
        id: 'risk-management-toolkit',
        title: 'Risk Management Toolkit',
        description: 'Comprehensive risk assessment and management documentation',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S4'],
        guidance: ['Personalised risk assessments', 'Family involvement evidence', 'Risk discussions', 'Assessment tools'],
        handler: generateRiskRegisterPDF,
        format: 'PDF'
    },
    {
        id: 'environment-safety-checklist',
        title: 'Environment Safety Checklist',
        description: 'Health and safety assessments for premises and equipment',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S5'],
        guidance: ['H&S risk assessments', 'Equipment maintenance', 'Fire safety checks', 'Environmental audits'],
        handler: generateObservationChecklistPDF,
        format: 'PDF'
    },
    {
        id: 'staffing-competency-matrix',
        title: 'Safe Staffing Competency Matrix',
        description: 'Staff qualification, training, and competency tracking system',
        category: 'safe_staffAndLeaders',
        domain: 'Safe',
        qualityStatements: ['S6'],
        guidance: ['Staffing level tools', 'Recruitment procedures', 'Training records', 'Competency assessments'],
        handler: generateTrainingTrackerPDF,
        format: 'PDF'
    },
    {
        id: 'infection-control-audit',
        title: 'Infection Prevention Control Audit',
        description: 'IPC policies, training, and practice audit templates',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S7'],
        guidance: ['IPC policies', 'Practice audits', 'Staff training', 'Meeting minutes'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'medicines-management',
        title: 'Medicines Management System',
        description: 'Comprehensive medicines safety and administration tracking',
        category: 'safe_processes',
        domain: 'Safe',
        qualityStatements: ['S8'],
        guidance: ['Medicines policies', 'MAR chart audits', 'Reconciliation records', 'Training assessments'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    
    // Effective Domain Templates
    {
        id: 'needs-assessment-toolkit',
        title: 'Holistic Needs Assessment Toolkit',
        description: 'Comprehensive assessment tools for health, care and wellbeing needs',
        category: 'effective_processes',
        domain: 'Effective',
        qualityStatements: ['E1'],
        guidance: ['Comprehensive assessments', 'Validated tools', 'Regular reviews', 'Specialist involvement'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'evidence-based-care-planner',
        title: 'Evidence-Based Care Planner',
        description: 'Care planning templates aligned with NICE guidelines and best practice',
        category: 'effective_processes',
        domain: 'Effective',
        qualityStatements: ['E2'],
        guidance: ['Person-centred plans', 'NICE compliance audits', 'Clinical pathways', 'Patient feedback'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'teamwork-collaboration-tracker',
        title: 'Teamwork and Collaboration Tracker',
        description: 'MDT meeting records and partnership working documentation',
        category: 'effective_staffAndLeaders',
        domain: 'Effective',
        qualityStatements: ['E3'],
        guidance: ['MDT meeting records', 'Partner feedback', 'Integrated records', 'Joint working protocols'],
        handler: generateMeetingMinutesPDF,
        format: 'PDF'
    },
    {
        id: 'health-promotion-toolkit',
        title: 'Health Promotion Toolkit',
        description: 'Health promotion activities and partnership documentation',
        category: 'effective_processes',
        domain: 'Effective',
        qualityStatements: ['E4'],
        guidance: ['Promotion materials', 'Partnership agreements', 'Wellbeing goals', 'Service signposting'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'outcomes-monitoring-dashboard',
        title: 'Outcomes Monitoring Dashboard',
        description: 'Quality monitoring, audit, and improvement tracking system',
        category: 'effective_outcomes',
        domain: 'Effective',
        qualityStatements: ['E5'],
        guidance: ['Quality audits', 'Performance dashboards', 'PROMs/PREMs', 'Benchmarking data'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'consent-documentation',
        title: 'Consent Documentation System',
        description: 'Consent policies, forms, and Mental Capacity Act compliance',
        category: 'effective_processes',
        domain: 'Effective',
        qualityStatements: ['E6'],
        guidance: ['Consent policies', 'Signed forms', 'Best Interest Decisions', 'MCA training'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    
    // Caring Domain Templates
    {
        id: 'dignity-compassion-assessment',
        title: 'Dignity and Compassion Assessment',
        description: 'Tools for observing and measuring compassionate care delivery',
        category: 'caring_peopleExperience',
        domain: 'Caring',
        qualityStatements: ['C1'],
        guidance: ['Staff observation tools', 'Patient feedback', 'Communication plans', 'Diversity training'],
        handler: generateObservationChecklistPDF,
        format: 'PDF'
    },
    {
        id: 'individualised-care-toolkit',
        title: 'Individualised Care Toolkit',
        description: 'Person-centred care planning with preferences and choices',
        category: 'caring_processes',
        domain: 'Caring',
        qualityStatements: ['C2'],
        guidance: ['Personalised plans', 'Choice evidence', 'Conversation records', 'Respect feedback'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'independence-support-planner',
        title: 'Independence Support Planner',
        description: 'Tools for promoting independence and enabling choices',
        category: 'caring_processes',
        domain: 'Caring',
        qualityStatements: ['C3'],
        guidance: ['Independence records', 'Assistive technology', 'Reablement goals', 'Positive risk assessments'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'emotional-wellbeing-tracker',
        title: 'Emotional Wellbeing Tracker',
        description: 'Emotional support and mental health response documentation',
        category: 'caring_staffAndLeaders',
        domain: 'Caring',
        qualityStatements: ['C4'],
        guidance: ['Emotional intelligence training', 'Distress response records', 'Psychological support', 'Caring feedback'],
        handler: generateStaffSupervisionPDF,
        format: 'PDF'
    },
    {
        id: 'workforce-wellbeing-system',
        title: 'Workforce Wellbeing System',
        description: 'Staff support, wellbeing, and positive culture documentation',
        category: 'caring_staffAndLeaders',
        domain: 'Caring',
        qualityStatements: ['C5'],
        guidance: ['Staff surveys', 'Support services', 'Supervision records', 'Culture evidence'],
        handler: generateStaffSupervisionPDF,
        format: 'PDF'
    },
    
    // Responsive Domain Templates
    {
        id: 'person-centred-care-tracker',
        title: 'Person-Centred Care Tracker',
        description: 'Documentation for co-created care and shared decision-making',
        category: 'responsive_peopleExperience',
        domain: 'Responsive',
        qualityStatements: ['R1'],
        guidance: ['Co-created plans', 'Review minutes', 'Service adaptation', 'Decision involvement'],
        handler: generateFeedbackFormPDF,
        format: 'PDF'
    },
    {
        id: 'care-integration-planner',
        title: 'Care Integration Planner',
        description: 'Flexible service delivery and partnership coordination tools',
        category: 'responsive_processes',
        domain: 'Responsive',
        qualityStatements: ['R2'],
        guidance: ['Flexible scheduling', 'Partnership agreements', 'Change responses', 'Contingency plans'],
        handler: generateMeetingMinutesPDF,
        format: 'PDF'
    },
    {
        id: 'information-accessibility-toolkit',
        title: 'Information Accessibility Toolkit',
        description: 'Accessible information provision in multiple formats',
        category: 'responsive_processes',
        domain: 'Responsive',
        qualityStatements: ['R3'],
        guidance: ['Multi-format materials', 'Digital systems', 'Understanding evidence', 'Advocacy services'],
        handler: generatePatientSurveyTemplatePDF,
        format: 'PDF'
    },
    {
        id: 'complaints-feedback-system',
        title: 'Complaints and Feedback System',
        description: 'Comprehensive complaints handling and service improvement',
        category: 'responsive_processes',
        domain: 'Responsive',
        qualityStatements: ['R4'],
        guidance: ['Complaints policy', 'Investigation records', 'Improvement analysis', 'Comfort feedback'],
        handler: generateComplaintsLogPDF,
        format: 'PDF'
    },
    {
        id: 'access-equity-analyzer',
        title: 'Access Equity Analyzer',
        description: 'Service access analysis and reasonable adjustments tracking',
        category: 'responsive_outcomes',
        domain: 'Responsive',
        qualityStatements: ['R5'],
        guidance: ['Uptake analysis', 'Impact assessments', 'Reasonable adjustments', 'Community partnerships'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'outcomes-equity-tracker',
        title: 'Outcomes Equity Tracker',
        description: 'Outcome analysis by demographics and inequality interventions',
        category: 'responsive_outcomes',
        domain: 'Responsive',
        qualityStatements: ['R6'],
        guidance: ['Stratified outcomes', 'Inequality actions', 'Targeted interventions', 'Diverse feedback'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    
    // Well-led Domain Templates
    {
        id: 'culture-vision-tracker',
        title: 'Culture and Vision Tracker',
        description: 'Shared vision, values, and culture development documentation',
        category: 'wellled_staffAndLeaders',
        domain: 'Well-led',
        qualityStatements: ['W1'],
        guidance: ['Vision documents', 'Staff surveys', 'Business plans', 'Values embedding'],
        handler: generateStaffSupervisionPDF,
        format: 'PDF'
    },
    {
        id: 'leadership-development-system',
        title: 'Leadership Development System',
        description: 'Leadership capability, visibility, and development tracking',
        category: 'wellled_staffAndLeaders',
        domain: 'Well-led',
        qualityStatements: ['W2'],
        guidance: ['Development records', '360 feedback', 'Visibility evidence', 'Succession planning'],
        handler: generateTrainingTrackerPDF,
        format: 'PDF'
    },
    {
        id: 'speak-up-culture-toolkit',
        title: 'Speak Up Culture Toolkit',
        description: 'Freedom to speak up policies and safe reporting systems',
        category: 'wellled_staffAndLeaders',
        domain: 'Well-led',
        qualityStatements: ['W3'],
        guidance: ['Whistleblowing policies', 'Concern records', 'Safety surveys', 'Guardian promotion'],
        handler: generateIncidentLogPDF,
        format: 'PDF'
    },
    {
        id: 'governance-framework',
        title: 'Governance Framework System',
        description: 'Comprehensive governance, risk management, and sustainability',
        category: 'wellled_processes',
        domain: 'Well-led',
        qualityStatements: ['W4'],
        guidance: ['Governance framework', 'Meeting minutes', 'Risk registers', 'Financial reports'],
        handler: generateMeetingMinutesPDF,
        format: 'PDF'
    },
    {
        id: 'partnership-community-tracker',
        title: 'Partnership and Community Tracker',
        description: 'Partnership working and community engagement documentation',
        category: 'wellled_processes',
        domain: 'Well-led',
        qualityStatements: ['W5'],
        guidance: ['Partnership meetings', 'MOU agreements', 'Strategic planning', 'Community feedback'],
        handler: generateMeetingMinutesPDF,
        format: 'PDF'
    },
    {
        id: 'learning-improvement-system',
        title: 'Learning and Improvement System',
        description: 'Continuous improvement, innovation, and learning culture tools',
        category: 'wellled_outcomes',
        domain: 'Well-led',
        qualityStatements: ['W6'],
        guidance: ['QI strategy', 'Performance dashboards', 'Innovation examples', 'Research participation'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    },
    {
        id: 'sustainability-tracker',
        title: 'Environmental Sustainability Tracker',
        description: 'Environmental impact assessment and sustainability initiatives',
        category: 'wellled_processes',
        domain: 'Well-led',
        qualityStatements: ['W7'],
        guidance: ['Sustainability strategy', 'Emissions data', 'Impact actions', 'Staff engagement'],
        handler: generateClinicalAuditPDF,
        format: 'PDF'
    }
];

const ResourcesPage = () => {
    const { currentUser } = useAuth();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedDomain, setSelectedDomain] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [isDownloading, setIsDownloading] = useState(null);

    // Get user's organization type from metadata
    const userOrganizationType = currentUser?.user_metadata?.organizationType || 
                                currentUser?.app_metadata?.organizationType || 
                                'Care Home'; // Default fallback

    // Function to filter guidance based on organization type
    const filterGuidanceByOrganization = (guidance) => {
        if (!guidance || !Array.isArray(guidance)) return [];
        
        return guidance
            .filter(item => {
                // Show items that don't have organization prefixes (general items)
                if (!item.includes('Care Home:') && !item.includes('Domiciliary Care:')) {
                    return true;
                }
                // Show items specific to user's organization type
                return item.startsWith(`${userOrganizationType}:`);
            })
            .map(item => {
                // Remove organization prefix for display
                if (item.startsWith(`${userOrganizationType}:`)) {
                    return item.replace(`${userOrganizationType}: `, '');
                }
                return item;
            });
    };

    const domains = ['all', 'Safe', 'Effective', 'Caring', 'Responsive', 'Well-led'];
    const domainColors = {
        'Safe': 'bg-red-100 text-red-800 border-red-200',
        'Effective': 'bg-green-100 text-green-800 border-green-200',
        'Caring': 'bg-blue-100 text-blue-800 border-blue-200',
        'Responsive': 'bg-purple-100 text-purple-800 border-purple-200',
        'Well-led': 'bg-orange-100 text-orange-800 border-orange-200',
        'all': 'bg-gray-100 text-gray-800 border-gray-200'
    };

    const filteredResources = resourceTemplates.filter(resource => {
        const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
        const matchesDomain = selectedDomain === 'all' || resource.domain === selectedDomain;
        const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            resource.domain.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesDomain && matchesSearch;
    });

    const handleDownload = async (resource) => {
        setIsDownloading(resource.title);
        try {
            await resource.handler();
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        } finally {
            setIsDownloading(null);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100" style={{
            background: 'linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Hero Header */}
                <div className="text-center py-16 mb-16" style={{
                    background: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.08), transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.06), transparent 50%), radial-gradient(circle at 40% 80%, rgba(59, 130, 246, 0.05), transparent 50%)'
                }}>
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
                        <FileText className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-5xl font-bold mb-6" style={{
                        color: '#1e293b'
                    }}>
                        CQC Compliance Resources
                    </h1>
                    <p className="text-xl max-w-4xl mx-auto leading-relaxed" style={{
                        color: '#64748b'
                    }}>
                        Download professional templates and tools to support your CQC compliance journey. 
                        All resources are designed to help you gather, organize, and present evidence effectively.
                    </p>
                    <div className="flex items-center justify-center gap-6 mt-8">
                        <div className="flex items-center gap-2 text-sm" style={{
                            color: '#64748b'
                        }}>
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span>12 Professional Templates</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm" style={{
                            color: '#64748b'
                        }}>
                            <Star className="h-4 w-4 text-yellow-500" />
                            <span>CQC Approved Standards</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Download className="h-4 w-4 text-blue-500" />
                            <span>Instant PDF Download</span>
                        </div>
                    </div>
                </div>

                {/* Evidence Categories Overview */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4" style={{
                            color: '#1e293b'
                        }}>Evidence Categories</h2>
                        <p className="max-w-2xl mx-auto" style={{
                            color: '#64748b'
                        }}>
                            Our resources are organized across the six key evidence categories that CQC inspectors look for
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Object.entries(evidenceCategories).map(([key, category]) => {
                            const IconComponent = category.icon;
                            return (
                                <div key={key} className="group relative">
                                    <div className="rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2" style={{
                                        background: 'rgba(255, 255, 255, 0.9)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(226, 232, 240, 0.8)',
                                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                                    }}>
                                        <div className="flex items-center mb-6">
                                            <div className={`p-4 rounded-xl bg-gradient-to-r ${category.gradient} shadow-lg mr-4`}>
                                                <IconComponent className="h-7 w-7 text-white" />
                                            </div>
                                            <h3 className="text-xl font-bold" style={{
                                                color: '#1e293b'
                                            }}>{category.name}</h3>
                                        </div>
                                        <p className="leading-relaxed" style={{
                                            color: '#64748b'
                                        }}>{category.description}</p>
                                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.gradient}`}></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="mb-12">
                    <div className="rounded-2xl shadow-lg p-6" style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
                    }}>
                        <div className="flex flex-col sm:flex-row gap-6 items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg">
                                    <Filter className="h-5 w-5 text-white" />
                                </div>
                                <select
                                    value={selectedDomain}
                                    onChange={(e) => setSelectedDomain(e.target.value)}
                                    className="rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-medium"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                        color: '#ffffff',
                                        backdropFilter: 'blur(5px)'
                                    }}
                                >
                                    <option value="all">All Domains</option>
                                    {domains.slice(1).map(domain => (
                                        <option key={domain} value={domain}>{domain}</option>
                                    ))}
                                </select>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-medium"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.1)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                        color: '#ffffff',
                                        backdropFilter: 'blur(5px)'
                                    }}
                                >
                                    <option value="all">All Categories</option>
                                    {Object.entries(evidenceCategories).map(([key, category]) => (
                                        <option key={key} value={key}>{category.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                                    <Search className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search resources..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-12 pr-6 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-80 transition-all duration-200"
                                    style={{
                                        background: 'rgba(255, 255, 255, 0.8)',
                                        border: '1px solid rgba(226, 232, 240, 0.8)',
                                        color: '#1e293b',
                                        backdropFilter: 'blur(5px)'
                                    }}
                                />
                            </div>
                        </div>
                        
                        {/* Domain Filter Buttons */}
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold mb-3" style={{
                                color: '#1e293b'
                            }}>Filter by CQC Assessment Domain</h3>
                            <div className="flex flex-wrap gap-2">
                                {domains.map(domain => {
                                    const count = domain === 'all' 
                                        ? resourceTemplates.length 
                                        : resourceTemplates.filter(r => r.domain === domain).length;
                                    
                                    return (
                                        <button
                                            key={domain}
                                            onClick={() => setSelectedDomain(domain)}
                                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                                                selectedDomain === domain
                                                    ? `${domainColors[domain]} shadow-md transform scale-105 border-2`
                                                    : 'hover:bg-gray-50 shadow-sm hover:shadow-md'
                                            }`}
                                            style={selectedDomain !== domain ? {
                                                background: 'rgba(255, 255, 255, 0.8)',
                                                border: '1px solid rgba(226, 232, 240, 0.8)',
                                                color: '#1e293b',
                                                backdropFilter: 'blur(5px)'
                                            } : {}}
                                        >
                                            {domain === 'all' ? 'All Domains' : domain} ({count})
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Resource Templates */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4" style={{
                            color: '#1e293b'
                        }}>
                            Available Resources
                        </h2>
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                            <FileText className="h-4 w-4" />
                            {filteredResources.length} Templates Available
                        </div>
                    </div>
                    {/* Resource Cards - Organized by Domain */}
                    {selectedDomain === 'all' ? (
                        // Show resources grouped by domain when 'all' is selected
                        domains.slice(1).map(domain => {
                            const domainResources = filteredResources.filter(r => r.domain === domain);
                            if (domainResources.length === 0) return null;
                            
                            return (
                                <div key={domain} className="mb-12">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className={`px-4 py-2 rounded-lg font-bold text-lg ${domainColors[domain]} border-2`}>
                                            {domain} Domain
                                        </div>
                                        <div className="h-px flex-1" style={{
                                            background: 'rgba(226, 232, 240, 0.6)'
                                        }}></div>
                                        <span className="font-medium" style={{
                                            color: '#64748b'
                                        }}>{domainResources.length} templates</span>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {domainResources.map((resource, index) => {
                                            const category = evidenceCategories[resource.category];
                                            const CategoryIcon = category?.icon || FileText;
                                            const isCurrentlyDownloading = isDownloading === resource.title;
                                            
                                            return (
                                                <div key={index} className="group relative">
                                                    <div className="rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full flex flex-col" style={{
                                                        background: 'rgba(255, 255, 255, 0.9)',
                                                        backdropFilter: 'blur(10px)',
                                                        border: '1px solid rgba(226, 232, 240, 0.8)',
                                                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                                                    }}>
                                                        <div className="flex items-start justify-between mb-4">
                                                            <div className={`p-2 rounded-lg bg-gradient-to-r ${category?.gradient || 'from-gray-500 to-gray-600'} shadow-lg flex-shrink-0`}>
                                                                <CategoryIcon className="h-5 w-5 text-white" />
                                                            </div>
                                                            <div className="flex flex-col gap-1">
                                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${domainColors[resource.domain]}`}>
                                                                    {resource.domain}
                                                                </span>
                                                                <span className="px-2 py-1 rounded-full text-xs font-medium" style={{
                                                                    background: 'rgba(226, 232, 240, 0.6)',
                                                                    color: '#64748b'
                                                                }}>
                                                                    {category?.name || resource.category}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        
                                                        <h3 className="text-lg font-bold mb-3 leading-tight" style={{
                                                            color: '#1e293b'
                                                        }}>
                                                            {resource.title}
                                                        </h3>
                                                        
                                                        <p className="mb-4 text-sm leading-relaxed" style={{
                                                            color: '#64748b'
                                                        }}>
                                                            {resource.description}
                                                        </p>
                                                        
                                                        <div className="mb-4">
                                                            <div className="text-xs" style={{
                                                                color: '#64748b'
                                                            }}>
                                                                <strong>Quality Statements:</strong> {resource.qualityStatements.join(', ')}
                                                            </div>
                                                        </div>
                                                        
                                                        {resource.guidance && (
                                                            <div className="mb-4">
                                                                <h4 className="text-xs font-semibold mb-2" style={{
                                                                    color: '#1e293b'
                                                                }}>Key Evidence Areas:</h4>
                                                                <ul className="text-xs space-y-1" style={{
                                                                    color: '#64748b'
                                                                }}>
                                                                    {filterGuidanceByOrganization(resource.guidance).slice(0, 2).map((item, idx) => (
                                                                        <li key={idx} className="flex items-start gap-1">
                                                                            <span className="text-blue-500 mt-0.5">•</span>
                                                                            <span>{item}</span>
                                                                        </li>
                                                                    ))}
                                                                    {filterGuidanceByOrganization(resource.guidance).length > 2 && (
                                                                        <li className="font-medium" style={{
                                                                            color: '#60a5fa'
                                                                        }}>+{filterGuidanceByOrganization(resource.guidance).length - 2} more areas...</li>
                                                                    )}
                                                                </ul>
                                                            </div>
                                                        )}
                                                        
                                                        <button
                                                            onClick={() => handleDownload(resource)}
                                                            disabled={isCurrentlyDownloading}
                                                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-md hover:shadow-lg text-sm mt-auto"
                                                        >
                                                            {isCurrentlyDownloading ? (
                                                                <div className="flex items-center justify-center gap-2">
                                                                    <div className="animate-spin rounded-full h-3 w-3 border-2 border-white border-t-transparent"></div>
                                                                    Generating...
                                                                </div>
                                                            ) : (
                                                                'Download Template'
                                                            )}
                                                        </button>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        // Show regular grid when a specific domain is selected
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredResources.map((resource, index) => {
                                const category = evidenceCategories[resource.category];
                                const CategoryIcon = category?.icon || FileText;
                                const isCurrentlyDownloading = isDownloading === resource.title;
                                
                                return (
                                    <div key={index} className="group relative">
                                        <div className="rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col" style={{
                                            background: 'rgba(255, 255, 255, 0.9)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(226, 232, 240, 0.8)',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                                        }}>
                                            <div className="flex items-start justify-between mb-6">
                                                <div className={`p-3 rounded-xl bg-gradient-to-r ${category?.gradient || 'from-gray-500 to-gray-600'} shadow-lg flex-shrink-0`}>
                                                    <CategoryIcon className="h-6 w-6 text-white" />
                                                </div>
                                                <div className="flex flex-col gap-2">
                                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${domainColors[resource.domain]}`}>
                                                        {resource.domain}
                                                    </span>
                                                    <span className="px-3 py-1 rounded-full text-sm font-medium" style={{
                                                        background: 'rgba(226, 232, 240, 0.6)',
                                                        color: '#64748b'
                                                    }}>
                                                        {category?.name || resource.category}
                                                    </span>
                                                </div>
                                            </div>
                                            
                                            <h3 className="text-xl font-bold mb-3 leading-tight" style={{
                                                color: '#1e293b'
                                            }}>
                                                {resource.title}
                                            </h3>
                                            
                                            <p className="mb-4 text-sm leading-relaxed" style={{
                                                color: '#64748b'
                                            }}>
                                                {resource.description}
                                            </p>
                                            
                                            <div className="mb-6">
                                                <div className="text-sm" style={{
                                                    color: '#64748b'
                                                }}>
                                                    <strong>Quality Statements:</strong> {resource.qualityStatements.join(', ')}
                                                </div>
                                            </div>
                                            
                                            {resource.guidance && (
                                                <div className="mb-6">
                                                    <h4 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{
                                                        color: '#1e293b'
                                                    }}>Key Evidence Areas:</h4>
                                                    <div className="flex flex-wrap gap-1">
                                                        {resource.guidance.slice(0, 3).map((item, idx) => (
                                                            <span key={idx} className="text-xs px-2 py-1 rounded-md" style={{
                                                                background: 'rgba(59, 130, 246, 0.1)',
                                                                color: '#3b82f6',
                                                                border: '1px solid rgba(59, 130, 246, 0.2)'
                                                            }}>
                                                                {item}
                                                            </span>
                                                        ))}
                                                        {resource.guidance.length > 3 && (
                                                            <span className="text-xs px-2 py-1" style={{
                                                                color: '#64748b'
                                                            }}>
                                                                +{resource.guidance.length - 3} more
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                            
                                            <button
                                                onClick={() => handleDownload(resource)}
                                                disabled={isCurrentlyDownloading}
                                                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 transform hover:scale-105 mt-auto" style={{
                                                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                                                }}
                                            >
                                                {isCurrentlyDownloading ? (
                                                    <>
                                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                                        Generating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Download className="h-4 w-4" />
                                                        Download
                                                    </>
                                                )}
                                            </button>
                                            
                                            {/* Hover effect overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Additional Information */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
                    
                    <div className="relative z-10">
                        <div className="text-center mb-12">
                            <h3 className="text-3xl font-bold mb-4">
                                How to Use These Resources
                            </h3>
                            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                                Follow these best practices to maximize the value of your CQC compliance resources
                            </p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                                    <span className="text-2xl">📋</span>
                                </div>
                                <h4 className="font-bold text-lg mb-3">Templates</h4>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    Download and customize these templates to fit your service's specific needs and processes.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                                    <span className="text-2xl">📊</span>
                                </div>
                                <h4 className="font-bold text-lg mb-3">Data Collection</h4>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    Use these tools to systematically collect evidence that demonstrates compliance with CQC standards.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                                    <span className="text-2xl">📁</span>
                                </div>
                                <h4 className="font-bold text-lg mb-3">Organization</h4>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    Organize your evidence by category to make it easily accessible during inspections.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                                    <span className="text-2xl">🔄</span>
                                </div>
                                <h4 className="font-bold text-lg mb-3">Continuous Improvement</h4>
                                <p className="text-blue-100 text-sm leading-relaxed">
                                    Regularly review and update your processes using the insights gathered from these tools.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Bottom spacing */}
                <div className="pb-12"></div>
            </div>
        </div>
    );
};

export default ResourcesPage;